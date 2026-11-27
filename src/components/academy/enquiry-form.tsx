import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { educationLevels, programOptions, timelineOptions } from "@/components/academy/data";
import { institutionEnquirySchema, studentEnquirySchema } from "@/lib/enquiry-schema";
import { supabase } from "@/integrations/supabase/client";

type EnquiryFormProps = { type: "student" | "institution" };

function textValue(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

function Field({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
    </div>
  );
}

const inputClassName = "h-11 rounded-none border-border bg-background px-3 text-sm shadow-none";
const selectClassName = "h-11 w-full appearance-none border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring";

export function EnquiryForm({ type }: EnquiryFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const isStudent = type === "student";
  const prefix = isStudent ? "student" : "institution";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    const form = event.currentTarget;
    const formData = new FormData(form);

    if (textValue(formData, "website")) {
      setSubmitted(true);
      return;
    }

    const shared = {
      contact_name: textValue(formData, "contact_name"),
      phone: textValue(formData, "phone"),
      email: textValue(formData, "email"),
      program_interest: textValue(formData, "program_interest"),
      message: textValue(formData, "message"),
    };

    setSubmitting(true);
    try {
      if (isStudent) {
        const parsed = studentEnquirySchema.safeParse({
          ...shared,
          college: textValue(formData, "college"),
          education_level: textValue(formData, "education_level"),
        });
        if (!parsed.success) {
          setErrorMessage(parsed.error.issues[0]?.message ?? "Please check the form and try again.");
          return;
        }
        const { error } = await supabase.from("academy_enquiries").insert({
          enquiry_type: "student",
          contact_name: parsed.data.contact_name,
          phone: parsed.data.phone,
          email: parsed.data.email,
          program_interest: parsed.data.program_interest,
          college: parsed.data.college,
          education_level: parsed.data.education_level,
          message: parsed.data.message || null,
        });
        if (error) throw new Error("The enquiry could not be saved.");
      } else {
        const parsed = institutionEnquirySchema.safeParse({
          ...shared,
          institution_name: textValue(formData, "institution_name"),
          designation: textValue(formData, "designation"),
          expected_students: textValue(formData, "expected_students"),
          preferred_timeline: textValue(formData, "preferred_timeline"),
        });
        if (!parsed.success) {
          setErrorMessage(parsed.error.issues[0]?.message ?? "Please check the form and try again.");
          return;
        }
        const { error } = await supabase.from("academy_enquiries").insert({
          enquiry_type: "institution",
          contact_name: parsed.data.contact_name,
          phone: parsed.data.phone,
          email: parsed.data.email,
          program_interest: parsed.data.program_interest,
          institution_name: parsed.data.institution_name,
          designation: parsed.data.designation,
          expected_students: parsed.data.expected_students,
          preferred_timeline: parsed.data.preferred_timeline,
          message: parsed.data.message || null,
        });
        if (error) throw new Error("The enquiry could not be saved.");
      }
      setSubmitted(true);
      formRef.current?.reset();
    } catch {
      setErrorMessage("We couldn’t send your enquiry just now. Please try again in a moment.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="border border-border bg-secondary/60 p-6 sm:p-8" role="status">
        <CheckCircle2 aria-hidden="true" className="size-8 text-primary" />
        <h3 className="mt-4 font-display text-xl font-semibold text-foreground">Enquiry received</h3>
        <p className="mt-2 max-w-lg text-sm leading-6 text-muted-foreground">
          Thank you. Your details have been shared with the Trizen Academy team.
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
        <label htmlFor={`${prefix}-website`}>Leave this field empty</label>
        <input id={`${prefix}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {isStudent ? (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id={`${prefix}-name`} label="Your name">
              <Input id={`${prefix}-name`} name="contact_name" autoComplete="name" required maxLength={100} className={inputClassName} />
            </Field>
            <Field id={`${prefix}-phone`} label="Phone number">
              <Input id={`${prefix}-phone`} name="phone" type="tel" autoComplete="tel" required minLength={7} maxLength={40} className={inputClassName} />
            </Field>
            <Field id={`${prefix}-email`} label="Email address">
              <Input id={`${prefix}-email`} name="email" type="email" autoComplete="email" required maxLength={254} className={inputClassName} />
            </Field>
            <Field id={`${prefix}-college`} label="College">
              <Input id={`${prefix}-college`} name="college" required maxLength={180} className={inputClassName} />
            </Field>
            <Field id={`${prefix}-education`} label="Current education level">
              <select id={`${prefix}-education`} name="education_level" required defaultValue="" className={selectClassName}>
                <option value="" disabled>Select your level</option>
                {educationLevels.map((level) => <option key={level} value={level}>{level}</option>)}
              </select>
            </Field>
            <Field id={`${prefix}-program`} label="Course or service">
              <select id={`${prefix}-program`} name="program_interest" required defaultValue="" className={selectClassName}>
                <option value="" disabled>Choose an area</option>
                {programOptions.map((program) => <option key={program} value={program}>{program}</option>)}
              </select>
            </Field>
          </div>
        </>
      ) : (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id={`${prefix}-institution`} label="Institution name">
              <Input id={`${prefix}-institution`} name="institution_name" required maxLength={180} className={inputClassName} />
            </Field>
            <Field id={`${prefix}-name`} label="Contact person">
              <Input id={`${prefix}-name`} name="contact_name" autoComplete="name" required maxLength={100} className={inputClassName} />
            </Field>
            <Field id={`${prefix}-designation`} label="Designation">
              <Input id={`${prefix}-designation`} name="designation" required maxLength={120} className={inputClassName} />
            </Field>
            <Field id={`${prefix}-phone`} label="Phone number">
              <Input id={`${prefix}-phone`} name="phone" type="tel" autoComplete="tel" required minLength={7} maxLength={40} className={inputClassName} />
            </Field>
            <Field id={`${prefix}-email`} label="Email address">
              <Input id={`${prefix}-email`} name="email" type="email" autoComplete="email" required maxLength={254} className={inputClassName} />
            </Field>
            <Field id={`${prefix}-program`} label="Program required">
              <select id={`${prefix}-program`} name="program_interest" required defaultValue="" className={selectClassName}>
                <option value="" disabled>Choose a program</option>
                {programOptions.map((program) => <option key={program} value={program}>{program}</option>)}
              </select>
            </Field>
            <Field id={`${prefix}-students`} label="Expected number of students">
              <Input id={`${prefix}-students`} name="expected_students" type="number" inputMode="numeric" min={1} max={100000} step={1} required className={inputClassName} />
            </Field>
            <Field id={`${prefix}-timeline`} label="Preferred timeline">
              <select id={`${prefix}-timeline`} name="preferred_timeline" required defaultValue="" className={selectClassName}>
                <option value="" disabled>Select a timeline</option>
                {timelineOptions.map((timeline) => <option key={timeline} value={timeline}>{timeline}</option>)}
              </select>
            </Field>
          </div>
        </>
      )}
      <Field id={`${prefix}-message`} label="Message (optional)">
        <Textarea id={`${prefix}-message`} name="message" maxLength={2000} rows={4} className="min-h-28 rounded-none border-border bg-background text-sm shadow-none" />
      </Field>
      {errorMessage ? <p className="text-sm text-destructive" role="alert">{errorMessage}</p> : null}
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-xs leading-5 text-muted-foreground">Your details will be used to respond to this enquiry.</p>
        <Button type="submit" disabled={submitting}>
          {submitting ? "Sending…" : "Send enquiry"} <ArrowRight aria-hidden="true" />
        </Button>
      </div>
    </form>
  );
}