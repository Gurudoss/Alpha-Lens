CREATE TABLE research (
    id BIGSERIAL PRIMARY KEY,

    user_id BIGINT NOT NULL
        REFERENCES users (id)
        ON DELETE CASCADE,

    symbol VARCHAR(20) NOT NULL,
    company_name VARCHAR(100),
    exchange VARCHAR(30),
    analysis_type VARCHAR(30),

    summary TEXT,
    financial_analysis TEXT,
    news_analysis TEXT,
    risk_analysis TEXT,
    opportunity_analysis TEXT,
    recommendation TEXT,

    confidence_score DOUBLE PRECISION,

    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_research_user_id
    ON research (user_id);

CREATE INDEX idx_research_symbol
    ON research (symbol);