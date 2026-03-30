from flask import Flask, request, jsonify, send_from_directory
import sqlite3
import os
import hashlib
from datetime import datetime

app = Flask(__name__, static_folder='.')

DB_PATH = os.path.join(os.path.dirname(__file__), 'uzum_sellers.db')

# ── CORS (flask-cors yo'q, qo'lda qo'shamiz) ──────────────────────────────────
@app.after_request
def add_cors(response):
    response.headers['Access-Control-Allow-Origin'] = '*'
    response.headers['Access-Control-Allow-Headers'] = 'Content-Type, Authorization'
    response.headers['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS'
    return response

@app.route('/', defaults={'path': ''}, methods=['OPTIONS'])
@app.route('/<path:path>', methods=['OPTIONS'])
def options_handler(path=''):
    return '', 204

# ── DATABASE SETUP ─────────────────────────────────────────────────────────────
def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    conn.executescript('''
        CREATE TABLE IF NOT EXISTS users (
            id        INTEGER PRIMARY KEY AUTOINCREMENT,
            name      TEXT,
            business  TEXT,
            phone     TEXT UNIQUE,
            email     TEXT UNIQUE,
            password  TEXT,
            role      TEXT DEFAULT "seller",
            created_at TEXT
        );
        CREATE TABLE IF NOT EXISTS logins (
            id         INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id    INTEGER,
            phone_or_email TEXT,
            ip         TEXT,
            created_at TEXT,
            FOREIGN KEY(user_id) REFERENCES users(id)
        );
    ''')
    conn.commit()
    conn.close()

def hash_pw(pw):
    return hashlib.sha256(pw.encode()).hexdigest()

def now():
    return datetime.utcnow().strftime('%Y-%m-%d %H:%M:%S')

# ── ROUTES ─────────────────────────────────────────────────────────────────────

# Serve the HTML file
@app.route('/')
def index():
    return send_from_directory('.', 'uzum-sellers.html')

# Register
@app.route('/api/register', methods=['POST'])
def register():
    data = request.get_json(force=True) or {}
    name     = (data.get('name') or '').strip()
    business = (data.get('business') or '').strip()
    phone    = (data.get('phone') or '').strip()
    email    = (data.get('email') or '').strip().lower()
    password = (data.get('password') or '').strip()

    if not all([name, business, phone, email, password]):
        return jsonify({'ok': False, 'error': 'Barcha maydonlarni to\'ldiring'}), 400

    conn = get_db()
    try:
        conn.execute(
            'INSERT INTO users (name, business, phone, email, password, created_at) VALUES (?,?,?,?,?,?)',
            (name, business, phone, email, hash_pw(password), now())
        )
        conn.commit()
        row = conn.execute('SELECT id, name, phone, email, business FROM users WHERE phone=?', (phone,)).fetchone()
        return jsonify({'ok': True, 'user': dict(row)}), 201
    except sqlite3.IntegrityError as e:
        msg = 'Bu telefon yoki email allaqachon ro\'yxatdan o\'tgan'
        return jsonify({'ok': False, 'error': msg}), 409
    finally:
        conn.close()

# Login
@app.route('/api/login', methods=['POST'])
def login():
    data = request.get_json(force=True) or {}
    identifier = (data.get('phone_or_email') or '').strip().lower()
    password   = (data.get('password') or '').strip()

    if not identifier or not password:
        return jsonify({'ok': False, 'error': 'Telefon/email va parolni kiriting'}), 400

    conn = get_db()
    try:
        row = conn.execute(
            'SELECT * FROM users WHERE (phone=? OR email=?) AND password=?',
            (identifier, identifier, hash_pw(password))
        ).fetchone()

        if not row:
            return jsonify({'ok': False, 'error': 'Login yoki parol noto\'g\'ri'}), 401

        # log the login
        ip = request.remote_addr
        conn.execute(
            'INSERT INTO logins (user_id, phone_or_email, ip, created_at) VALUES (?,?,?,?)',
            (row['id'], identifier, ip, now())
        )
        conn.commit()
        user = {k: row[k] for k in row.keys() if k != 'password'}
        return jsonify({'ok': True, 'user': user}), 200
    finally:
        conn.close()

# Get all users (admin panel uchun)
@app.route('/api/users', methods=['GET'])
def get_users():
    conn = get_db()
    rows = conn.execute(
        'SELECT id, name, business, phone, email, role, created_at FROM users ORDER BY id DESC'
    ).fetchall()
    conn.close()
    return jsonify({'ok': True, 'users': [dict(r) for r in rows]})

# Get all logins
@app.route('/api/logins', methods=['GET'])
def get_logins():
    conn = get_db()
    rows = conn.execute(
        '''SELECT l.id, u.name, u.email, l.phone_or_email, l.ip, l.created_at
           FROM logins l LEFT JOIN users u ON u.id=l.user_id
           ORDER BY l.id DESC LIMIT 100'''
    ).fetchall()
    conn.close()
    return jsonify({'ok': True, 'logins': [dict(r) for r in rows]})

# ── MAIN ───────────────────────────────────────────────────────────────────────
if __name__ == '__main__':
    init_db()
    print('✅ Server ishga tushdi: http://localhost:5000')
    print('📦 DB:', DB_PATH)
    app.run(host='0.0.0.0', port=5000, debug=True)