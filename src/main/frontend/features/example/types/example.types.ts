export interface ExampleItem {
  id: string;
  name: string;
  email: string;
  message: string;
  notes?: string;
}

export interface GreetingFormValues {
  name: string;
  email: string;
  notes?: string;
}
