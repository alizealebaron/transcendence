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

CREATE DATABASE IF NOT EXISTS showdown;

CREATE TABLE pokemon(
   pkm_id SMALLINT,
   pkm_name VARCHAR(15),
   pkm_height SMALLINT,
   phm_weight SMALLINT,
   pkm_pv SMALLINT,
   pkm_atk SMALLINT,
   pkm_def SMALLINT,
   pkm_spatk SMALLINT,
   pkm_spdef SMALLINT,
   pkm_spd SMALLINT,
   PRIMARY KEY(pkm_id)
);

CREATE TABLE pokemon_type(
   type_id COUNTER,
   type_name VARCHAR(20),
   PRIMARY KEY(type_id)
);

CREATE TABLE pokemon_ability(
   abi_id COUNTER,
   abi_name VARCHAR(20),
   abi_description VARCHAR(100),
   PRIMARY KEY(abi_id)
);

CREATE TABLE user_(
   user_id COUNTER,
   user_name VARCHAR(30),
   user_email VARCHAR(50),
   user_password VARCHAR(255),
   user_role VARCHAR(10),
   user_win SMALLINT,
   user_loose SMALLINT,
   user_elo BYTE,
   user_language VARCHAR(25),
   user_avatar VARCHAR(50),
   PRIMARY KEY(user_id)
);

CREATE TABLE pokemon_attack(
   atk_id COUNTER,
   atk_name VARCHAR(50),
   atk_categorie VARCHAR(20),
   atk_pp BYTE,
   atk_precision BYTE,
   atk_description VARCHAR(100),
   atk_effect VARCHAR(50),
   atk_effect_prob BYTE,
   type_id INT NOT NULL,
   PRIMARY KEY(atk_id),
   FOREIGN KEY(type_id) REFERENCES pokemon_type(type_id)
);

CREATE TABLE Team(
   team_id COUNTER,
   team_name VARCHAR(50),
   user_id INT NOT NULL,
   PRIMARY KEY(team_id),
   FOREIGN KEY(user_id) REFERENCES user_(user_id)
);

CREATE TABLE pkm_object(
   obj_id COUNTER,
   obj_name VARCHAR(50),
   obj_description VARCHAR(50),
   PRIMARY KEY(obj_id)
);

CREATE TABLE pkm_nature(
   nat_id COUNTER,
   nat_name VARCHAR(50),
   nat_up VARCHAR(50),
   nat_down VARCHAR(50),
   PRIMARY KEY(nat_id)
);

CREATE TABLE battle(
   bat_id COUNTER,
   bat_date DATE,
   PRIMARY KEY(bat_id)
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
   is_hidden LOGICAL,
   PRIMARY KEY(pkm_id, abi_id),
   FOREIGN KEY(pkm_id) REFERENCES pokemon(pkm_id),
   FOREIGN KEY(abi_id) REFERENCES pokemon_ability(abi_id)
);

CREATE TABLE link_user_friends(
   user_id INT,
   user_id_1 INT,
   statut VARCHAR(50),
   PRIMARY KEY(user_id, user_id_1),
   FOREIGN KEY(user_id) REFERENCES user_(user_id),
   FOREIGN KEY(user_id_1) REFERENCES user_(user_id)
);

CREATE TABLE link_pokemon_team(
   obj_id INT,
   pkm_gender VARCHAR(10),
   pkm_ev_pv BYTE,
   pkm_ev_atk BYTE,
   pkm_ev_def BYTE,
   pkm_ev_spatk BYTE,
   pkm_ev_spdef BYTE,
   pkm_ev_spd BYTE,
   nat_id INT NOT NULL,
   pkm_id SMALLINT NOT NULL,
   team_id INT NOT NULL,
   PRIMARY KEY(obj_id),
   UNIQUE(nat_id),
   FOREIGN KEY(obj_id) REFERENCES pkm_object(obj_id),
   FOREIGN KEY(nat_id) REFERENCES pkm_nature(nat_id),
   FOREIGN KEY(pkm_id) REFERENCES pokemon(pkm_id),
   FOREIGN KEY(team_id) REFERENCES Team(team_id)
);

CREATE TABLE link_atk_pkm(
   pkm_id SMALLINT,
   atk_id INT,
   PRIMARY KEY(pkm_id, atk_id),
   FOREIGN KEY(pkm_id) REFERENCES pokemon(pkm_id),
   FOREIGN KEY(atk_id) REFERENCES pokemon_attack(atk_id)
);

CREATE TABLE link_user_bat(
   user_id INT,
   user_id_1 INT,
   bat_id INT,
   PRIMARY KEY(user_id, user_id_1, bat_id),
   FOREIGN KEY(user_id) REFERENCES user_(user_id),
   FOREIGN KEY(user_id_1) REFERENCES user_(user_id),
   FOREIGN KEY(bat_id) REFERENCES battle(bat_id)
);