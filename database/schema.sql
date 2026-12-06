-- ============================================================
--  AlphaCodex 2.0 — SQL Database Schema
--  Production-ready relational schema (MySQL / PostgreSQL)
--  For reference / backend migration
-- ============================================================

-- ── Settings ──────────────────────────────────────────────
SET NAMES utf8mb4;
SET time_zone = '+00:00';

-- ════════════════════════════════════════════════════════════
--  TABLE: users
-- ════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS users (
    id                   BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name                 VARCHAR(120)       NOT NULL,
    username             VARCHAR(50)        NOT NULL,
    email                VARCHAR(255)       NOT NULL,
    password_hash        VARCHAR(255)       NOT NULL,          -- bcrypt hash
    role                 ENUM('student','admin','moderator') NOT NULL DEFAULT 'student',
    status               ENUM('active','banned','suspended','deleted') NOT NULL DEFAULT 'active',

    -- Profile
    bio                  TEXT               DEFAULT NULL,
    avatar_url           VARCHAR(500)       DEFAULT NULL,
    country              VARCHAR(80)        DEFAULT NULL,
    github_url           VARCHAR(300)       DEFAULT NULL,
    linkedin_url         VARCHAR(300)       DEFAULT NULL,
    website_url          VARCHAR(300)       DEFAULT NULL,

    -- Progress
    points               INT UNSIGNED       NOT NULL DEFAULT 0,
    solved               INT UNSIGNED       NOT NULL DEFAULT 0,
    streak               INT UNSIGNED       NOT NULL DEFAULT 0,
    longest_streak       INT UNSIGNED       NOT NULL DEFAULT 0,
    total_submissions    INT UNSIGNED       NOT NULL DEFAULT 0,
    accepted_submissions INT UNSIGNED       NOT NULL DEFAULT 0,
    level                ENUM('Beginner','Intermediate','Advanced') NOT NULL DEFAULT 'Beginner',

    -- Preferences
    preferred_language   VARCHAR(50)        NOT NULL DEFAULT 'JavaScript',
    theme                ENUM('dark','light','system') NOT NULL DEFAULT 'dark',
    editor_theme         VARCHAR(50)        NOT NULL DEFAULT 'monokai',
    font_size            TINYINT UNSIGNED   NOT NULL DEFAULT 14,

    -- Auth
    email_verified       TINYINT(1)         NOT NULL DEFAULT 0,
    email_verified_at    TIMESTAMP          DEFAULT NULL,
    last_active_at       TIMESTAMP          DEFAULT NULL,
    joined_at            DATE               NOT NULL,
    created_at           TIMESTAMP          NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at           TIMESTAMP          NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    UNIQUE KEY uq_username (username),
    UNIQUE KEY uq_email    (email),
    KEY idx_role           (role),
    KEY idx_status         (status),
    KEY idx_points         (points DESC),
    KEY idx_solved         (solved DESC),
    KEY idx_last_active    (last_active_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ════════════════════════════════════════════════════════════
--  TABLE: problems
-- ════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS problems (
    id              INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title           VARCHAR(200)       NOT NULL,
    slug            VARCHAR(220)       NOT NULL,
    description     LONGTEXT           NOT NULL,
    difficulty      ENUM('Easy','Medium','Hard') NOT NULL,
    topic           VARCHAR(80)        DEFAULT NULL,          -- DSA, JavaScript, Python …
    tags            JSON               DEFAULT NULL,          -- ["Array","Hash Table"]
    languages       JSON               DEFAULT NULL,          -- ["JavaScript","Python","Java"]
    examples        JSON               DEFAULT NULL,          -- [{input,output,explanation}]
    constraints     JSON               DEFAULT NULL,          -- ["2 <= nums.length <= 10^4"]
    hints           JSON               DEFAULT NULL,
    solution_js     LONGTEXT           DEFAULT NULL,
    solution_py     LONGTEXT           DEFAULT NULL,
    solution_java   LONGTEXT           DEFAULT NULL,
    solution_cpp    LONGTEXT           DEFAULT NULL,
    solution_ts     LONGTEXT           DEFAULT NULL,
    acceptance      DECIMAL(5,2)       NOT NULL DEFAULT 0.00, -- 72.50 %
    submissions     INT UNSIGNED       NOT NULL DEFAULT 0,
    is_active       TINYINT(1)         NOT NULL DEFAULT 1,
    is_premium      TINYINT(1)         NOT NULL DEFAULT 0,
    created_by      BIGINT UNSIGNED    DEFAULT NULL,
    created_at      TIMESTAMP          NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP          NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    UNIQUE KEY uq_slug         (slug),
    KEY idx_difficulty         (difficulty),
    KEY idx_topic              (topic),
    KEY idx_is_active          (is_active),
    KEY idx_acceptance         (acceptance),
    FULLTEXT KEY ft_title_desc (title, description),
    CONSTRAINT fk_problems_creator FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ════════════════════════════════════════════════════════════
--  TABLE: submissions
-- ════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS submissions (
    id             BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id        BIGINT UNSIGNED    NOT NULL,
    problem_id     INT    UNSIGNED    NOT NULL,
    language       VARCHAR(50)        NOT NULL,
    code           LONGTEXT           DEFAULT NULL,
    status         ENUM(
                       'Accepted',
                       'Wrong Answer',
                       'Time Limit Exceeded',
                       'Memory Limit Exceeded',
                       'Runtime Error',
                       'Compile Error',
                       'Pending'
                   ) NOT NULL DEFAULT 'Pending',
    runtime_ms     INT UNSIGNED       DEFAULT NULL,           -- milliseconds
    memory_mb      DECIMAL(6,2)       DEFAULT NULL,           -- megabytes
    tests_passed   SMALLINT UNSIGNED  NOT NULL DEFAULT 0,
    tests_total    SMALLINT UNSIGNED  NOT NULL DEFAULT 0,
    score          TINYINT UNSIGNED   NOT NULL DEFAULT 0,     -- 0-100
    error_message  TEXT               DEFAULT NULL,
    created_at     TIMESTAMP          NOT NULL DEFAULT CURRENT_TIMESTAMP,

    KEY idx_user_id    (user_id),
    KEY idx_problem_id (problem_id),
    KEY idx_status     (status),
    KEY idx_language   (language),
    KEY idx_created_at (created_at),

    CONSTRAINT fk_subs_user    FOREIGN KEY (user_id)    REFERENCES users(id)    ON DELETE CASCADE,
    CONSTRAINT fk_subs_problem FOREIGN KEY (problem_id) REFERENCES problems(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ════════════════════════════════════════════════════════════
--  TABLE: progress  (solved problems per user)
-- ════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS progress (
    id               BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id          BIGINT UNSIGNED   NOT NULL,
    problem_id       INT    UNSIGNED   NOT NULL,
    languages_used   JSON              DEFAULT NULL,          -- ["JavaScript","Python"]
    solve_count      SMALLINT UNSIGNED NOT NULL DEFAULT 1,
    starred          TINYINT(1)        NOT NULL DEFAULT 0,
    notes            TEXT              DEFAULT NULL,
    first_solved_at  TIMESTAMP         NOT NULL DEFAULT CURRENT_TIMESTAMP,
    last_solved_at   TIMESTAMP         NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    UNIQUE KEY uq_user_problem (user_id, problem_id),
    KEY idx_user_id            (user_id),
    KEY idx_problem_id         (problem_id),
    KEY idx_first_solved       (first_solved_at),

    CONSTRAINT fk_prog_user    FOREIGN KEY (user_id)    REFERENCES users(id)    ON DELETE CASCADE,
    CONSTRAINT fk_prog_problem FOREIGN KEY (problem_id) REFERENCES problems(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ════════════════════════════════════════════════════════════
--  TABLE: sessions
-- ════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS sessions (
    id          BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id     BIGINT UNSIGNED   NOT NULL,
    token       VARCHAR(128)      NOT NULL,
    ip_address  VARCHAR(45)       DEFAULT NULL,
    user_agent  TEXT              DEFAULT NULL,
    created_at  TIMESTAMP         NOT NULL DEFAULT CURRENT_TIMESTAMP,
    expires_at  TIMESTAMP         NOT NULL,
    revoked_at  TIMESTAMP         DEFAULT NULL,

    UNIQUE KEY uq_token (token),
    KEY idx_user_id     (user_id),
    KEY idx_expires_at  (expires_at),

    CONSTRAINT fk_sessions_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ════════════════════════════════════════════════════════════
--  TABLE: badges
-- ════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS badges (
    id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    slug        VARCHAR(80)   NOT NULL,
    name        VARCHAR(100)  NOT NULL,
    icon        VARCHAR(20)   NOT NULL DEFAULT '🏅',
    description TEXT          NOT NULL,
    color       VARCHAR(20)   DEFAULT '#6366f1',
    points      INT UNSIGNED  NOT NULL DEFAULT 0,
    created_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,

    UNIQUE KEY uq_slug (slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ════════════════════════════════════════════════════════════
--  TABLE: user_badges  (many-to-many)
-- ════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS user_badges (
    id          BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id     BIGINT UNSIGNED NOT NULL,
    badge_id    INT    UNSIGNED NOT NULL,
    awarded_at  TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,

    UNIQUE KEY uq_user_badge (user_id, badge_id),
    KEY idx_user_id          (user_id),
    KEY idx_badge_id         (badge_id),

    CONSTRAINT fk_ub_user  FOREIGN KEY (user_id)  REFERENCES users(id)  ON DELETE CASCADE,
    CONSTRAINT fk_ub_badge FOREIGN KEY (badge_id) REFERENCES badges(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ════════════════════════════════════════════════════════════
--  TABLE: discussions  (problem comments)
-- ════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS discussions (
    id          BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    problem_id  INT    UNSIGNED NOT NULL,
    user_id     BIGINT UNSIGNED NOT NULL,
    parent_id   BIGINT UNSIGNED DEFAULT NULL,               -- NULL = top-level comment
    text        TEXT            NOT NULL,
    likes       INT UNSIGNED    NOT NULL DEFAULT 0,
    is_deleted  TINYINT(1)      NOT NULL DEFAULT 0,
    created_at  TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    KEY idx_problem_id (problem_id),
    KEY idx_user_id    (user_id),
    KEY idx_parent_id  (parent_id),
    KEY idx_created_at (created_at),

    CONSTRAINT fk_disc_problem FOREIGN KEY (problem_id) REFERENCES problems(id) ON DELETE CASCADE,
    CONSTRAINT fk_disc_user    FOREIGN KEY (user_id)    REFERENCES users(id)    ON DELETE CASCADE,
    CONSTRAINT fk_disc_parent  FOREIGN KEY (parent_id)  REFERENCES discussions(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ════════════════════════════════════════════════════════════
--  TABLE: ai_history  (chat sessions)
-- ════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS ai_history (
    id           BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id      BIGINT UNSIGNED   NOT NULL,
    session_id   VARCHAR(80)       NOT NULL,                -- groups messages into a conversation
    role         ENUM('user','assistant') NOT NULL,
    message      LONGTEXT          NOT NULL,
    tokens_used  INT UNSIGNED      DEFAULT NULL,
    created_at   TIMESTAMP         NOT NULL DEFAULT CURRENT_TIMESTAMP,

    KEY idx_user_id    (user_id),
    KEY idx_session_id (session_id),
    KEY idx_created_at (created_at),

    CONSTRAINT fk_ai_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ════════════════════════════════════════════════════════════
--  TABLE: settings  (per-user preferences)
-- ════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS settings (
    user_id          BIGINT UNSIGNED PRIMARY KEY,
    theme            ENUM('dark','light','system') NOT NULL DEFAULT 'dark',
    editor_theme     VARCHAR(50)      NOT NULL DEFAULT 'monokai',
    font_size        TINYINT UNSIGNED NOT NULL DEFAULT 14,
    tab_size         TINYINT UNSIGNED NOT NULL DEFAULT 2,
    auto_complete    TINYINT(1)       NOT NULL DEFAULT 1,
    auto_save        TINYINT(1)       NOT NULL DEFAULT 1,
    notifications    TINYINT(1)       NOT NULL DEFAULT 1,
    preferred_lang   VARCHAR(50)      NOT NULL DEFAULT 'JavaScript',
    email_digest     ENUM('daily','weekly','never') NOT NULL DEFAULT 'weekly',
    show_streak      TINYINT(1)       NOT NULL DEFAULT 1,
    compact_mode     TINYINT(1)       NOT NULL DEFAULT 0,
    updated_at       TIMESTAMP        NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_settings_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ════════════════════════════════════════════════════════════
--  TABLE: notifications
-- ════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS notifications (
    id          BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id     BIGINT UNSIGNED NOT NULL,
    type        VARCHAR(50)     NOT NULL,                   -- solve, badge, streak, welcome, system
    message     TEXT            NOT NULL,
    link        VARCHAR(500)    DEFAULT NULL,
    is_read     TINYINT(1)      NOT NULL DEFAULT 0,
    created_at  TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,

    KEY idx_user_id    (user_id),
    KEY idx_is_read    (is_read),
    KEY idx_created_at (created_at),

    CONSTRAINT fk_notif_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ════════════════════════════════════════════════════════════
--  TABLE: daily_challenges
-- ════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS daily_challenges (
    id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    problem_id  INT    UNSIGNED NOT NULL,
    date        DATE            NOT NULL,
    created_by  BIGINT UNSIGNED DEFAULT NULL,
    created_at  TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,

    UNIQUE KEY uq_date     (date),
    KEY idx_problem_id     (problem_id),

    CONSTRAINT fk_dc_problem FOREIGN KEY (problem_id) REFERENCES problems(id) ON DELETE CASCADE,
    CONSTRAINT fk_dc_creator FOREIGN KEY (created_by) REFERENCES users(id)    ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ════════════════════════════════════════════════════════════
--  SEED: badges
-- ════════════════════════════════════════════════════════════
INSERT IGNORE INTO badges (id, slug, name, icon, description, color, points) VALUES
(1,  'first-solve',  'First Blood',     '🩸', 'Solved your first problem',          '#ef4444', 10),
(2,  'streak-7',     'Week Warrior',    '🔥', '7-day coding streak',                '#f59e0b', 50),
(3,  'streak-30',    'Month Master',    '🌟', '30-day coding streak',               '#f59e0b', 200),
(4,  'streak-100',   'Century Coder',   '💯', '100-day coding streak',              '#6366f1', 1000),
(5,  'solve-10',     'Getting Started', '🚀', 'Solved 10 problems',                 '#10b981', 20),
(6,  'solve-50',     'Problem Solver',  '⚡', 'Solved 50 problems',                 '#22d3ee', 100),
(7,  'solve-100',    'Centurion',       '🏆', 'Solved 100 problems',                '#f59e0b', 500),
(8,  'solve-500',    'Legend',          '👑', 'Solved 500 problems',                '#6366f1', 2000),
(9,  'hard-5',       'Hard Mode',       '💀', 'Solved 5 hard problems',             '#ef4444', 150),
(10, 'multilingual', 'Polyglot',        '🌐', 'Used 5 or more different languages', '#8b5cf6', 200),
(11, 'dsa-master',   'DSA Master',      '🧮', 'Solved 20 DSA problems',             '#22d3ee', 300),
(12, 'top-10',       'Top 10',          '🥇', 'Reached top 10 on the leaderboard',  '#f59e0b', 500);


-- ════════════════════════════════════════════════════════════
--  VIEWS (useful analytics queries)
-- ════════════════════════════════════════════════════════════

-- Leaderboard view
CREATE OR REPLACE VIEW vw_leaderboard AS
SELECT
    u.id,
    u.username,
    u.name,
    u.avatar_url,
    u.points,
    u.solved,
    u.streak,
    u.level,
    u.country,
    RANK() OVER (ORDER BY u.points DESC) AS `rank`
FROM users u
WHERE u.role = 'student' AND u.status = 'active'
ORDER BY u.points DESC;

-- Acceptance rate per problem
CREATE OR REPLACE VIEW vw_problem_stats AS
SELECT
    p.id,
    p.title,
    p.difficulty,
    p.topic,
    COUNT(s.id)                                                           AS total_submissions,
    SUM(s.status = 'Accepted')                                           AS accepted_submissions,
    ROUND(SUM(s.status = 'Accepted') / NULLIF(COUNT(s.id), 0) * 100, 2) AS acceptance_rate
FROM problems p
LEFT JOIN submissions s ON s.problem_id = p.id
GROUP BY p.id;

-- Daily submission count
CREATE OR REPLACE VIEW vw_daily_submissions AS
SELECT
    DATE(created_at) AS `date`,
    COUNT(*)         AS total,
    SUM(status = 'Accepted') AS accepted
FROM submissions
GROUP BY DATE(created_at)
ORDER BY `date` DESC;

-- User language breakdown
CREATE OR REPLACE VIEW vw_user_languages AS
SELECT
    s.user_id,
    s.language,
    COUNT(*)                           AS total_submissions,
    SUM(s.status = 'Accepted')         AS accepted,
    COUNT(DISTINCT s.problem_id)       AS unique_problems
FROM submissions s
GROUP BY s.user_id, s.language;


-- ════════════════════════════════════════════════════════════
--  STORED PROCEDURES
-- ════════════════════════════════════════════════════════════

DELIMITER //

-- Award badge if not already awarded
CREATE PROCEDURE IF NOT EXISTS sp_award_badge(
    IN p_user_id  BIGINT UNSIGNED,
    IN p_badge_slug VARCHAR(80)
)
BEGIN
    DECLARE v_badge_id INT UNSIGNED;
    SELECT id INTO v_badge_id FROM badges WHERE slug = p_badge_slug LIMIT 1;
    IF v_badge_id IS NOT NULL THEN
        INSERT IGNORE INTO user_badges (user_id, badge_id) VALUES (p_user_id, v_badge_id);
        UPDATE users SET points = points + (SELECT points FROM badges WHERE id = v_badge_id)
        WHERE id = p_user_id;
    END IF;
END //

-- Record submission and update user stats
CREATE PROCEDURE IF NOT EXISTS sp_submit_solution(
    IN p_user_id    BIGINT UNSIGNED,
    IN p_problem_id INT    UNSIGNED,
    IN p_language   VARCHAR(50),
    IN p_code       LONGTEXT,
    IN p_status     VARCHAR(30),
    IN p_runtime    INT,
    IN p_memory     DECIMAL(6,2)
)
BEGIN
    DECLARE v_points INT DEFAULT 0;
    DECLARE v_difficulty VARCHAR(10);
    DECLARE v_already_solved INT DEFAULT 0;

    INSERT INTO submissions (user_id, problem_id, language, code, status, runtime_ms, memory_mb)
    VALUES (p_user_id, p_problem_id, p_language, p_code, p_status, p_runtime, p_memory);

    UPDATE users SET total_submissions = total_submissions + 1 WHERE id = p_user_id;

    IF p_status = 'Accepted' THEN
        SELECT COUNT(*) INTO v_already_solved FROM progress WHERE user_id = p_user_id AND problem_id = p_problem_id;

        IF v_already_solved = 0 THEN
            INSERT INTO progress (user_id, problem_id, languages_used)
            VALUES (p_user_id, p_problem_id, JSON_ARRAY(p_language))
            ON DUPLICATE KEY UPDATE
                solve_count   = solve_count + 1,
                languages_used = JSON_ARRAY_APPEND(IFNULL(languages_used, JSON_ARRAY()), '$', p_language),
                last_solved_at = CURRENT_TIMESTAMP;

            SELECT difficulty INTO v_difficulty FROM problems WHERE id = p_problem_id;
            SET v_points = CASE v_difficulty WHEN 'Easy' THEN 10 WHEN 'Medium' THEN 20 ELSE 40 END;

            UPDATE users
            SET solved               = solved + 1,
                accepted_submissions = accepted_submissions + 1,
                points               = points + v_points
            WHERE id = p_user_id;
        ELSE
            UPDATE users SET accepted_submissions = accepted_submissions + 1 WHERE id = p_user_id;
        END IF;
    END IF;
END //

DELIMITER ;


-- ════════════════════════════════════════════════════════════
--  INDEXES for performance
-- ════════════════════════════════════════════════════════════
CREATE INDEX IF NOT EXISTS idx_subs_user_created  ON submissions (user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_subs_prob_status   ON submissions (problem_id, status);
CREATE INDEX IF NOT EXISTS idx_prog_user_problem  ON progress    (user_id, problem_id);
CREATE INDEX IF NOT EXISTS idx_notif_user_unread  ON notifications (user_id, is_read, created_at DESC);
