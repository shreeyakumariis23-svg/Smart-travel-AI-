import json
import os
import bcrypt
from datetime import datetime

USERS_FILE = 'users.json'

def load_users():
    if os.path.exists(USERS_FILE):
        with open(USERS_FILE, 'r') as f:
            return json.load(f)
    return []

def save_users(users):
    with open(USERS_FILE, 'w') as f:
        json.dump(users, f, indent=2)

def hash_password(password):
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

def verify_password(password, hashed):
    return bcrypt.checkpw(password.encode('utf-8'), hashed.encode('utf-8'))

def register_user(email, password, name):
    users = load_users()
    
    if any(u['email'] == email for u in users):
        return None, "Email already registered"
    
    user = {
        'id': len(users) + 1,
        'email': email,
        'password': hash_password(password),
        'name': name,
        'created_at': datetime.now().isoformat()
    }
    
    users.append(user)
    save_users(users)
    return user, None

def login_user(email, password):
    users = load_users()
    user = next((u for u in users if u['email'] == email), None)
    
    if not user or not verify_password(password, user['password']):
        return None, "Invalid email or password"
    
    return user, None

def get_user_by_email(email):
    users = load_users()
    return next((u for u in users if u['email'] == email), None)

def get_user_by_id(user_id):
    users = load_users()
    return next((u for u in users if u['id'] == user_id), None)
