export interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  features: string[];
  applications: string[];
  icon: any;
  image: string;
  weights: string[];
}

export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface NavLink {
  href: string;
  label: string;
  icon: any;
}
