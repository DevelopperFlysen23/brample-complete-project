CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255),
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    phone VARCHAR(20),
    subscription_tier VARCHAR(50) DEFAULT 'free',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS demandes (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    numero VARCHAR(20) UNIQUE NOT NULL,
    titre VARCHAR(200) NOT NULL,
    description TEXT,
    type_demande VARCHAR(50),
    priorite VARCHAR(20) DEFAULT 'Normale',
    status VARCHAR(50) DEFAULT 'en_attente',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO users (email, first_name, last_name, subscription_tier) VALUES
('user@example.com', 'Jean', 'Dupont', 'premium');

INSERT INTO demandes (user_id, numero, titre, description, type_demande, priorite, status) VALUES
(1, '#2024-001', 'Problème de connexion', 'Je ne peux pas me connecter', 'Support technique', 'Élevée', 'en_cours'),
(1, '#2024-002', 'Nouvelle fonctionnalité', 'Ajouter export PDF', 'Fonctionnalité', 'Normale', 'en_attente');
