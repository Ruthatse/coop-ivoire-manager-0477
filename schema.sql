-- Schema for CoopIvoire

-- Members Table
CREATE TABLE IF NOT EXISTS members (
    id BIGINT PRIMARY KEY,
    name TEXT NOT NULL,
    location TEXT,
    crop TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Stocks Table
CREATE TABLE IF NOT EXISTS stocks (
    id BIGINT PRIMARY KEY,
    member TEXT,
    crop TEXT,
    quantity DECIMAL,
    grade TEXT,
    date TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Public Access (for demo purposes)
ALTER TABLE members ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public Access" ON members FOR ALL USING (true);

ALTER TABLE stocks ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public Access" ON stocks FOR ALL USING (true);