/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Experience {
  title: string;
  company: string;
  period: string;
  description: string[];
  location?: string;
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
}

export interface CVData {
  name: string;
  title: string;
  profile: string;
  experience: Experience[];
  leadership: Experience[];
  performance: Experience[];
  education: Experience[];
  languages: { name: string; level: string }[];
  tech: string[];
  skills: string[];
  contact: {
    phone: string;
    email: string;
    linkedin: string;
    location: string;
  };
}
