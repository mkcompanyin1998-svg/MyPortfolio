-- Create storage bucket for contact attachments
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'contact-attachments',
  'contact-attachments',
  true,
  5242880, -- 5MB limit
  ARRAY['image/jpeg', 'image/png', 'image/gif', 'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain']
) ON CONFLICT (id) DO NOTHING;

-- Create RLS policies for storage
CREATE POLICY "select_contact_attachments" ON storage.objects FOR SELECT
  TO public USING (bucket_id = 'contact-attachments');

CREATE POLICY "insert_contact_attachments" ON storage.objects FOR INSERT
  TO public WITH CHECK (bucket_id = 'contact-attachments');

CREATE POLICY "update_contact_attachments" ON storage.objects FOR UPDATE
  TO public USING (bucket_id = 'contact-attachments');

CREATE POLICY "delete_contact_attachments" ON storage.objects FOR DELETE
  TO public USING (bucket_id = 'contact-attachments');
