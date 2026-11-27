CREATE TABLE public.academy_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  enquiry_type text NOT NULL CHECK (enquiry_type IN ('student', 'institution')),
  contact_name varchar(100) NOT NULL CHECK (length(trim(contact_name)) > 0),
  institution_name varchar(180),
  designation varchar(120),
  phone varchar(40) NOT NULL CHECK (length(trim(phone)) BETWEEN 7 AND 40),
  email varchar(254) NOT NULL CHECK (length(trim(email)) BETWEEN 3 AND 254),
  college varchar(180),
  education_level varchar(80),
  program_interest varchar(160) NOT NULL CHECK (length(trim(program_interest)) > 0),
  expected_students integer,
  preferred_timeline varchar(120),
  message varchar(2000),
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'resolved')),
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT academy_enquiries_type_fields_check CHECK (
    (enquiry_type = 'student'
      AND college IS NOT NULL AND length(trim(college)) > 0
      AND education_level IS NOT NULL AND length(trim(education_level)) > 0
      AND institution_name IS NULL AND designation IS NULL
      AND expected_students IS NULL AND preferred_timeline IS NULL)
    OR
    (enquiry_type = 'institution'
      AND institution_name IS NOT NULL AND length(trim(institution_name)) > 0
      AND designation IS NOT NULL AND length(trim(designation)) > 0
      AND expected_students IS NOT NULL AND expected_students > 0
      AND preferred_timeline IS NOT NULL AND length(trim(preferred_timeline)) > 0
      AND college IS NULL AND education_level IS NULL)
  )
);
GRANT INSERT ON public.academy_enquiries TO anon, authenticated;
GRANT ALL ON public.academy_enquiries TO service_role;
ALTER TABLE public.academy_enquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public may submit new academy enquiries"
  ON public.academy_enquiries
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (status = 'new');