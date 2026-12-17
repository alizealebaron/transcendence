/* ************************************************************************* */
/*                                                                           */
/*                                                      :::      ::::::::    */
/*  db_creation.sql                                   :+:      :+:    :+:    */
/*                                                  +:+ +:+         +:+      */
/*  By: alebaron, rruiz, emarette, tcolson        +#+  +:+       +#+         */
/*                                              +#+#+#+#+#+   +#+            */
/*  Created: 2026/09/28 17:56:45 by alebaron        #+#    #+#               */
/*  Updated: 2026/09/28 17:56:46 by alebaron        ###   ########.fr        */
/*                                                                           */
/* ************************************************************************* */

/* +-----------------------------------------------------------------------+ */
/* |                          Création de la DB                            | */
/* +-----------------------------------------------------------------------+ */

CREATE DATABASE IF NOT EXISTS showdown;
USE showdown;

/* +-----------------------------------------------------------------------+ */
/* |                       Destructions des tables                         | */
/* +-----------------------------------------------------------------------+ */

-- === Tables de liaison en premier === --
DROP TABLE IF EXISTS link_atk_mod;
DROP TABLE IF EXISTS link_user_bat;
DROP TABLE IF EXISTS link_atk_pkm;
DROP TABLE IF EXISTS link_user_friends;
DROP TABLE IF EXISTS link_pkm_abi;
DROP TABLE IF EXISTS link_pkm_type;
DROP TABLE IF EXISTS link_user_chat;
DROP TABLE IF EXISTS link_bat_chat;

-- === Tables dépendantes === --
DROP TABLE IF EXISTS pokemon_modification;
DROP TABLE IF EXISTS team;
DROP TABLE IF EXISTS pokemon_attack;

-- === Tables indépendantes === --
DROP TABLE IF EXISTS messages;
DROP TABLE IF EXISTS battle;
DROP TABLE IF EXISTS pokemon_nature;
DROP TABLE IF EXISTS pokemon_object;
DROP TABLE IF EXISTS user_showdown;
DROP TABLE IF EXISTS pokemon_ability;
DROP TABLE IF EXISTS pokemon_type;
DROP TABLE IF EXISTS pokemon;
DROP TABLE IF EXISTS chat_room;

/* +-----------------------------------------------------------------------+ */
/* |                         Création des tables                           | */
/* +-----------------------------------------------------------------------+ */

CREATE TABLE pokemon(
   pkm_id SMALLINT,
   pkm_num SMALLINT,
   pkm_name VARCHAR(40) ,
   pkm_height SMALLINT,
   pkm_weight SMALLINT,
   pkm_pv SMALLINT,
   pkm_atk SMALLINT,
   pkm_def SMALLINT,
   pkm_spatk SMALLINT,
   pkm_spdef SMALLINT,
   pkm_spd SMALLINT,
   pkm_gender VARCHAR(50),
   PRIMARY KEY(pkm_id)
);

CREATE TABLE pokemon_type(
   type_id INT AUTO_INCREMENT,
   type_name VARCHAR(20) ,
   PRIMARY KEY(type_id)
);

CREATE TABLE pokemon_ability(
   abi_id INT AUTO_INCREMENT,
   abi_name VARCHAR(20),
   abi_description VARCHAR(300),
   PRIMARY KEY(abi_id)
);

CREATE TABLE user_showdown(
   user_id INT AUTO_INCREMENT,
   user_token VARCHAR(100),
   user_name VARCHAR(30) ,
   user_email VARCHAR(100) ,
   user_password VARCHAR(255) ,
   user_role VARCHAR(10) ,
   user_win SMALLINT,
   user_loose SMALLINT,
   user_elo SMALLINT,
   user_language VARCHAR(25) ,
   user_avatar VARCHAR(50) ,
   PRIMARY KEY(user_id),
   UNIQUE(user_name),
   UNIQUE(user_email),
   UNIQUE(user_token)
);

CREATE TABLE pokemon_attack(
   atk_id INT AUTO_INCREMENT,
   atk_name VARCHAR(50) ,
   atk_precision TINYINT,
   atk_power SMALLINT,
   atk_pp TINYINT,
   atk_priority TINYINT,
   atk_effect_prob TINYINT,
   type_id INT NOT NULL,
   atk_category VARCHAR(20),
   atk_target VARCHAR(30),
   atk_ailment VARCHAR(20),
   atk_ailment_chance TINYINT,
   atk_flinch_chance TINYINT,
   atk_drain TINYINT,
   atk_healing TINYINT,
   atk_crit_rate TINYINT,
   atk_min_hits TINYINT,
   atk_max_hits TINYINT,
   atk_min_turns TINYINT,
   atk_max_turns TINYINT,
   atk_stat_chance TINYINT,
   atk_stat_changes VARCHAR(300),
   atk_description VARCHAR(300),
   PRIMARY KEY(atk_id),
   FOREIGN KEY(type_id) REFERENCES pokemon_type(type_id)
);

CREATE TABLE team(
   team_id INT AUTO_INCREMENT,
   team_name VARCHAR(50),
   team_is_valid BOOLEAN,
   user_id INT NOT NULL,
   UNIQUE(user_id, team_name),
   PRIMARY KEY(team_id),
   FOREIGN KEY(user_id) REFERENCES user_showdown(user_id) ON DELETE CASCADE
);

CREATE TABLE pokemon_object(
   obj_id INT AUTO_INCREMENT,
   obj_num SMALLINT,
   obj_name VARCHAR(50),
   obj_description VARCHAR(300),
   obj_fling_power SMALLINT,
   obj_fling_effect VARCHAR(50),
   obj_attributes VARCHAR(300),
   obj_category VARCHAR(50),
   PRIMARY KEY(obj_id)
);

CREATE TABLE pokemon_nature(
   nat_id INT AUTO_INCREMENT,
   nat_name VARCHAR(50) ,
   nat_up VARCHAR(50) ,
   nat_down VARCHAR(50) ,
   PRIMARY KEY(nat_id)
);

CREATE TABLE battle(
   bat_id INT AUTO_INCREMENT,
   bat_date DATE,
   bat_winner_id INT NOT NULL,
   PRIMARY KEY(bat_id)
);

CREATE TABLE pokemon_modification(
   pkm_mod_id INT AUTO_INCREMENT,
   pkm_gender VARCHAR(10) ,
   pkm_ev_pv TINYINT,
   pkm_ev_atk TINYINT,
   pkm_ev_spatk TINYINT,
   pkm_ev_def TINYINT,
   pkm_ev_spdef TINYINT,
   pkm_ev_spd TINYINT,
   team_id INT NOT NULL,
   nat_id INT NOT NULL,
   obj_id INT,
   abi_id INT,
   pkm_id SMALLINT NOT NULL,
   pkm_slot TINYINT NOT NULL,
   PRIMARY KEY(pkm_mod_id),
   UNIQUE(team_id, pkm_id),
   UNIQUE(team_id, pkm_slot),
   UNIQUE(pkm_mod_id, pkm_id),
   FOREIGN KEY(team_id) REFERENCES team(team_id) ON DELETE CASCADE,
   FOREIGN KEY(nat_id) REFERENCES pokemon_nature(nat_id),
   FOREIGN KEY(obj_id) REFERENCES pokemon_object(obj_id),
   FOREIGN KEY(abi_id) REFERENCES pokemon_ability(abi_id),
   FOREIGN KEY(pkm_id) REFERENCES pokemon(pkm_id)
);

CREATE TABLE link_pkm_type(
   pkm_id SMALLINT,
   type_id INT,
   PRIMARY KEY(pkm_id, type_id),
   FOREIGN KEY(pkm_id) REFERENCES pokemon(pkm_id),
   FOREIGN KEY(type_id) REFERENCES pokemon_type(type_id)
);

CREATE TABLE link_pkm_abi(
   pkm_id SMALLINT,
   abi_id INT,
   is_hidden BOOLEAN,
   PRIMARY KEY(pkm_id, abi_id),
   FOREIGN KEY(pkm_id) REFERENCES pokemon(pkm_id),
   FOREIGN KEY(abi_id) REFERENCES pokemon_ability(abi_id)
);

CREATE TABLE link_user_friends(
   user_id INT,
   user_id_1 INT,
   statut VARCHAR(50) ,
   PRIMARY KEY(user_id, user_id_1),
   FOREIGN KEY(user_id) REFERENCES user_showdown(user_id) ON DELETE CASCADE,
   FOREIGN KEY(user_id_1) REFERENCES user_showdown(user_id) ON DELETE CASCADE
);

CREATE TABLE link_atk_pkm(
   pkm_id SMALLINT,
   atk_id INT,
   PRIMARY KEY(pkm_id, atk_id),
   FOREIGN KEY(pkm_id) REFERENCES pokemon(pkm_id),
   FOREIGN KEY(atk_id) REFERENCES pokemon_attack(atk_id)
);

CREATE TABLE link_user_bat(
   user_id_winner INT,
   user_id_looser INT,
   bat_id INT,
   PRIMARY KEY(user_id_winner, user_id_looser, bat_id),
   FOREIGN KEY(user_id_winner) REFERENCES user_showdown(user_id) ON DELETE CASCADE,
   FOREIGN KEY(user_id_looser) REFERENCES user_showdown(user_id) ON DELETE CASCADE,
   FOREIGN KEY(bat_id) REFERENCES battle(bat_id) ON DELETE CASCADE
);

CREATE TABLE link_atk_mod(
   atk_id INT,
   pkm_mod_id INT,
   pkm_id SMALLINT NOT NULL,
   atk_slot TINYINT NOT NULL,
   PRIMARY KEY(atk_id, pkm_mod_id),
   UNIQUE(pkm_mod_id, atk_slot),
   FOREIGN KEY(atk_id) REFERENCES pokemon_attack(atk_id),
   FOREIGN KEY(pkm_mod_id, pkm_id) REFERENCES pokemon_modification(pkm_mod_id, pkm_id) ON DELETE CASCADE,
   FOREIGN KEY(pkm_id, atk_id) REFERENCES link_atk_pkm(pkm_id, atk_id)
);

/* CHAT TABLES */

CREATE TABLE chat_room(
   room_id INT AUTO_INCREMENT,
   room_key VARCHAR(64) NOT NULL,
   room_type ENUM('GLOBAL', 'BATTLE', 'DIRECT') NOT NULL,
   room_status ENUM('ACTIVE', 'ARCHIVED') NOT NULL DEFAULT 'ACTIVE',
   room_created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
   PRIMARY KEY(room_id),
   UNIQUE(room_key)
);

CREATE TABLE messages(
   msg_id INT AUTO_INCREMENT,
   room_id INT,
   user_id INT,
   msg_content VARCHAR(2000),
   msg_created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
   PRIMARY KEY(msg_id),
   FOREIGN KEY(room_id) REFERENCES chat_room(room_id) ON DELETE CASCADE,
   FOREIGN KEY(user_id) REFERENCES user_showdown(user_id) ON DELETE CASCADE,
   INDEX idx_messages_room_msg (room_id, msg_id)
);

CREATE TABLE link_user_chat(
   user_id INT NOT NULL,
   room_id INT NOT NULL,
   PRIMARY KEY(user_id, room_id),
   FOREIGN KEY(user_id) REFERENCES user_showdown(user_id) ON DELETE CASCADE,
   FOREIGN KEY(room_id) REFERENCES chat_room(room_id) ON DELETE CASCADE
);

CREATE TABLE link_bat_chat(
   bat_id INT NOT NULL,
   room_id INT NOT NULL,
   PRIMARY KEY(bat_id),
   UNIQUE(room_id),
   FOREIGN KEY(bat_id) REFERENCES battle(bat_id) ON DELETE CASCADE,
   FOREIGN KEY(room_id) REFERENCES chat_room(room_id) ON DELETE CASCADE
);
