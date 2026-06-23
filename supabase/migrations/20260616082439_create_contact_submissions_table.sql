CREATE TABLE contact_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  file_url TEXT,
  file_name TEXT,
  file_size BIGINT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_read BOOLEAN DEFAULT FALSE
);

-- Enable RLS
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Create policies for authenticated users (admin access)
CREATE POLICY "select_contact_submissions" ON contact_submissions FOR SELECT
  TO authenticated USING (true);

CREATE POLICY "insert_contact_submissions" ON contact_submissions FOR INSERT
  TO authenticated WITH CHECK (true);

-- Create a policy for anonymous inserts (for the contact form)
CREATE POLICY "insert_contact_submissions_anon" ON contact_submissions FOR INSERT
  TO anon WITH CHECK (true);

-- Create an index on created_at for faster queries
CREATE INDEX idx_contact_submissions_created_at ON contact_submissions(created_at DESC);
