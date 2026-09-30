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

-- === Tables de liaison et tables dépendantes en premier === --
DROP TABLE IF EXISTS link_user_bat;
DROP TABLE IF EXISTS link_atk_pokemon;
DROP TABLE IF EXISTS link_pokemon_team;
DROP TABLE IF EXISTS link_user_friends;
DROP TABLE IF EXISTS link_pokemon_abi;
DROP TABLE IF EXISTS link_pokemon_type;

-- === Tables référencées par les précédentes === --
DROP TABLE IF EXISTS team;
DROP TABLE IF EXISTS pokemon_attack;

-- === Tables indépendantes === --
DROP TABLE IF EXISTS battle;
DROP TABLE IF EXISTS pokemon_nature;
DROP TABLE IF EXISTS pokemon_object;
DROP TABLE IF EXISTS user_showdown;
DROP TABLE IF EXISTS pokemon_ability;
DROP TABLE IF EXISTS pokemon_type;
DROP TABLE IF EXISTS pokemon;

/* +-----------------------------------------------------------------------+ */
/* |                         Création des tables                           | */
/* +-----------------------------------------------------------------------+ */

CREATE TABLE pokemon(
   pokemon_id SMALLINT,
   pokemon_name VARCHAR(15),
   pokemon_height SMALLINT,
   phm_weight SMALLINT,
   pokemon_pv SMALLINT,
   pokemon_atk SMALLINT,
   pokemon_def SMALLINT,
   pokemon_spatk SMALLINT,
   pokemon_spdef SMALLINT,
   pokemon_spd SMALLINT,
   PRIMARY KEY(pokemon_id)
);

CREATE TABLE pokemon_type(
   type_id INT AUTO_INCREMENT,
   type_name VARCHAR(20),
   PRIMARY KEY(type_id)
);

CREATE TABLE pokemon_ability(
   abi_id INT AUTO_INCREMENT,
   abi_name VARCHAR(20),
   abi_description VARCHAR(100),
   PRIMARY KEY(abi_id)
);

CREATE TABLE user_showdown(
   user_id INT AUTO_INCREMENT,
   user_name VARCHAR(30),
   user_email VARCHAR(50),
   user_password VARCHAR(255),
   user_role VARCHAR(10),
   user_win SMALLINT,
   user_loose SMALLINT,
   user_elo TINYINT UNSIGNED,
   user_language VARCHAR(25),
   user_avatar VARCHAR(50),
   PRIMARY KEY(user_id)
);

CREATE TABLE pokemon_attack(
   atk_id INT AUTO_INCREMENT,
   atk_name VARCHAR(50),
   atk_categorie VARCHAR(20),
   atk_pp TINYINT UNSIGNED,
   atk_precision TINYINT UNSIGNED,
   atk_description VARCHAR(100),
   atk_effect VARCHAR(50),
   atk_effect_prob TINYINT UNSIGNED,
   type_id INT NOT NULL,
   PRIMARY KEY(atk_id),
   FOREIGN KEY(type_id) REFERENCES pokemon_type(type_id)
);

CREATE TABLE team(
   team_id INT AUTO_INCREMENT,
   team_name VARCHAR(50),
   user_id INT NOT NULL,
   PRIMARY KEY(team_id),
   FOREIGN KEY(user_id) REFERENCES user_showdown(user_id)
);

CREATE TABLE pokemon_object(
   obj_id INT AUTO_INCREMENT,
   obj_name VARCHAR(50),
   obj_description VARCHAR(50),
   PRIMARY KEY(obj_id)
);

CREATE TABLE pokemon_nature(
   nat_id INT AUTO_INCREMENT,
   nat_name VARCHAR(50),
   nat_up VARCHAR(50),
   nat_down VARCHAR(50),
   PRIMARY KEY(nat_id)
);

CREATE TABLE battle(
   bat_id INT AUTO_INCREMENT,
   bat_date DATE,
   PRIMARY KEY(bat_id)
);

CREATE TABLE link_pokemon_type(
   pokemon_id SMALLINT,
   type_id INT,
   PRIMARY KEY(pokemon_id, type_id),
   FOREIGN KEY(pokemon_id) REFERENCES pokemon(pokemon_id),
   FOREIGN KEY(type_id) REFERENCES pokemon_type(type_id)
);

CREATE TABLE link_pokemon_abi(
   pokemon_id SMALLINT,
   abi_id INT,
   is_hidden BOOLEAN,
   PRIMARY KEY(pokemon_id, abi_id),
   FOREIGN KEY(pokemon_id) REFERENCES pokemon(pokemon_id),
   FOREIGN KEY(abi_id) REFERENCES pokemon_ability(abi_id)
);

CREATE TABLE link_user_friends(
   user_id INT,
   user_id_1 INT,
   statut VARCHAR(50),
   PRIMARY KEY(user_id, user_id_1),
   FOREIGN KEY(user_id) REFERENCES user_showdown(user_id),
   FOREIGN KEY(user_id_1) REFERENCES user_showdown(user_id)
);

CREATE TABLE link_pokemon_team(
   obj_id INT,
   pokemon_gender VARCHAR(10),
   pokemon_ev_pv TINYINT UNSIGNED,
   pokemon_ev_atk TINYINT UNSIGNED,
   pokemon_ev_def TINYINT UNSIGNED,
   pokemon_ev_spatk TINYINT UNSIGNED,
   pokemon_ev_spdef TINYINT UNSIGNED,
   pokemon_ev_spd TINYINT UNSIGNED,
   nat_id INT NOT NULL,
   pokemon_id SMALLINT NOT NULL,
   team_id INT NOT NULL,
   PRIMARY KEY(obj_id),
   UNIQUE(nat_id),
   FOREIGN KEY(obj_id) REFERENCES pokemon_object(obj_id),
   FOREIGN KEY(nat_id) REFERENCES pokemon_nature(nat_id),
   FOREIGN KEY(pokemon_id) REFERENCES pokemon(pokemon_id),
   FOREIGN KEY(team_id) REFERENCES team(team_id)
);

CREATE TABLE link_atk_pokemon(
   pokemon_id SMALLINT,
   atk_id INT,
   PRIMARY KEY(pokemon_id, atk_id),
   FOREIGN KEY(pokemon_id) REFERENCES pokemon(pokemon_id),
   FOREIGN KEY(atk_id) REFERENCES pokemon_attack(atk_id)
);

CREATE TABLE link_user_bat(
   user_winner_id INT,
   user_looser_id INT,
   bat_id INT,
   PRIMARY KEY(user_winner_id, user_looser_id, bat_id),
   FOREIGN KEY(user_winner_id) REFERENCES user_showdown(user_id),
   FOREIGN KEY(user_looser_id) REFERENCES user_showdown(user_id),
   FOREIGN KEY(bat_id) REFERENCES battle(bat_id)
);