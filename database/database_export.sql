--
-- PostgreSQL database dump
--

\restrict KmbcYQIsNew2c7nQ9rzofVIStaUN95x1pVbviXhROgIZpTBIIPG1BbXi0N7bOqs

-- Dumped from database version 18.0
-- Dumped by pg_dump version 18.0

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: demandes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.demandes (
    id integer NOT NULL,
    user_id integer,
    numero character varying(20) NOT NULL,
    titre character varying(200) NOT NULL,
    description text,
    type_demande character varying(50),
    priorite character varying(20) DEFAULT 'Normale'::character varying,
    status character varying(50) DEFAULT 'en_attente'::character varying,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.demandes OWNER TO postgres;

--
-- Name: demandes_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.demandes_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.demandes_id_seq OWNER TO postgres;

--
-- Name: demandes_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.demandes_id_seq OWNED BY public.demandes.id;


--
-- Name: users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.users (
    id integer NOT NULL,
    email character varying(255) NOT NULL,
    password_hash character varying(255),
    first_name character varying(100),
    last_name character varying(100),
    phone character varying(20),
    subscription_tier character varying(50) DEFAULT 'free'::character varying,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.users OWNER TO postgres;

--
-- Name: users_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.users_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.users_id_seq OWNER TO postgres;

--
-- Name: users_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.users_id_seq OWNED BY public.users.id;


--
-- Name: demandes id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.demandes ALTER COLUMN id SET DEFAULT nextval('public.demandes_id_seq'::regclass);


--
-- Name: users id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users ALTER COLUMN id SET DEFAULT nextval('public.users_id_seq'::regclass);


--
-- Data for Name: demandes; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.demandes (id, user_id, numero, titre, description, type_demande, priorite, status, created_at, updated_at) FROM stdin;
1	1	#2024-001	Probleme de connexion	Je ne peux pas me connecter a mon compte	Support technique	Elevee	en_cours	2025-09-26 23:31:47.847349	2025-09-26 23:31:47.847349
2	1	#2024-002	Nouvelle fonctionnalite	Ajouter un export PDF	Demande de fonctionnalite	Normale	en_attente	2025-09-26 23:31:58.682929	2025-09-26 23:31:58.682929
4	1	DEM-20250928-001	Test API	Test de création	Bug report	Normale	en_cours	2025-09-28 16:14:17.316434	2025-09-28 16:14:17.316434
5	1	DEM-20250928-002	ahh	bbbnnn	Support technique	Normale	en_cours	2025-09-28 16:24:12.247259	2025-09-28 16:24:12.247259
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.users (id, email, password_hash, first_name, last_name, phone, subscription_tier, created_at) FROM stdin;
1	bah.cheick@example.com	\N	Cheick	Bah	\N	premium	2025-09-26 23:27:56.826403
3	bah@example.com	\N	Cheick	Bah	\N	premium	2025-09-26 23:29:51.335481
\.


--
-- Name: demandes_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.demandes_id_seq', 5, true);


--
-- Name: users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.users_id_seq', 3, true);


--
-- Name: demandes demandes_numero_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.demandes
    ADD CONSTRAINT demandes_numero_key UNIQUE (numero);


--
-- Name: demandes demandes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.demandes
    ADD CONSTRAINT demandes_pkey PRIMARY KEY (id);


--
-- Name: users users_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_email_key UNIQUE (email);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: demandes demandes_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.demandes
    ADD CONSTRAINT demandes_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- PostgreSQL database dump complete
--

\unrestrict KmbcYQIsNew2c7nQ9rzofVIStaUN95x1pVbviXhROgIZpTBIIPG1BbXi0N7bOqs

