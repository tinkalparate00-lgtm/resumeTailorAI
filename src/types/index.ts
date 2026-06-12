export interface Profile {
  id: string;
  user_id: string;
  full_name: string | null;
  email: string;
  created_at: string;
  updated_at: string;
}

export interface Resume {
  id: string;
  user_id: string;
  filename: string;
  file_path: string;
  extracted_text: string;
  created_at: string;
}

export interface JobDescription {
  id: string;
  user_id: string;
  job_title: string;
  company: string;
  description: string;
  created_at: string;
}

export interface Analysis {
  id: string;
  user_id: string;
  resume_id: string;
  job_description_id: string;
  match_score: number;
  missing_keywords: string[];
  matched_keywords: string[];
  skill_gaps: string[];
  suggestions: string[];
  created_at: string;
}

export interface AnalysisWithRelations extends Analysis {
  resume?: Resume;
  job_description?: JobDescription;
}

export interface AnalysisResult {
  score: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  skillGaps: string[];
  suggestions: string[];
}

export interface ActionResult<T = void> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface DashboardStats {
  totalResumes: number;
  totalJobs: number;
  totalAnalyses: number;
  averageScore: number;
}

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Omit<Profile, "id" | "created_at" | "updated_at"> & {
          id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Omit<Profile, "id">>;
      };
      resumes: {
        Row: Resume;
        Insert: Omit<Resume, "id" | "created_at"> & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<Omit<Resume, "id">>;
      };
      job_descriptions: {
        Row: JobDescription;
        Insert: Omit<JobDescription, "id" | "created_at"> & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<Omit<JobDescription, "id">>;
      };
      analyses: {
        Row: Analysis;
        Insert: Omit<Analysis, "id" | "created_at"> & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<Omit<Analysis, "id">>;
      };
    };
  };
}
