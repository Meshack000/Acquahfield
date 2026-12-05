# Staff Page Handbook

## Overview
The Staff page (`/staff`) introduces the headmaster, teaching staff, and administrative team of Acquahfield Montessori School. It is designed to give parents and visitors insight into the educators who guide our pupils' learning journey.

## Page Structure

The page is divided into four sections, each representing a category of staff:

### 1. Headmaster
- **Title:** "Headmaster"
- **Description:** Leadership guiding our school's vision and values.
- **Features:** The headmaster profile is displayed first, highlighting their role in school leadership.

### 2. Grade 7 Teachers
- **Title:** "Grade 7 Teachers"
- **Description:** Preparing pupils for the transition to the next stage of their education.
- **Content:** Features teachers responsible for Grade 7 (the final year of primary school). These teachers prepare pupils for the transition to junior secondary education.

### 3. Grade 5 & 6 Teachers
- **Title:** "Grade 5 & 6 Teachers"
- **Description:** Building critical thinking and leadership skills in upper primary.
- **Content:** Features teachers for Grades 5 and 6, focusing on the upper primary phase where pupils deepen their learning and critical thinking skills.

### 4. Primary Teachers
- **Title:** "Primary Teachers"
- **Description:** Foundational educators in creche, kindergarten, and grades 1–3.
- **Content:** Includes teachers across the full primary range:
  - Creche Teacher
  - Kindergarten Teacher
  - Grade 1 Teacher
  - Grade 2 Teacher
  - Grade 3 Teacher

## Data Structure

Staff data is defined in `src/data/staff.ts`:

```typescript
export type StaffMember = {
  name: string;
  role: string;
  grade?: string;
};

export type StaffSection = {
  title: string;
  description: string;
  members: StaffMember[];
};

export const staffSections: StaffSection[] = [
  // Headmaster, Grade 7, Grade 5&6, Primary
];
```

Each `StaffMember` has:
- `name`: The teacher's full name
- `role`: Their teaching role/grade level
- `grade`: Optional grade identifier (used for grouping)

## Adding New Staff

To add new staff members:

1. **Edit `src/data/staff.ts`**:
   - Add new `StaffMember` objects to the appropriate array (`headmaster`, `grade7Teachers`, `grade56Teachers`, or `primaryTeachers`)
   - Or add new sections to the `staffSections` array if creating a new category

2. **The page will automatically update** to display the new staff member in the correct section.

## Design Guidelines

- **Consistent formatting**: All staff members follow the same name/role format
- **Visual hierarchy**: Sections are ordered from leadership (Headmaster) down to foundational teachers
- **Responsive design**: The page adapts from mobile to large desktop screens
- **Accessibility**: Each member has proper ARIA labels and semantic HTML

## Page Location

- **URL:** `/staff`
- **Route:** Defined in `src/App.tsx` under the `<Routes>` component
- **Layout:** Uses the default `Layout` component (Navbar + Footer)

## Future Enhancements

- Add staff photos alongside names
- Include teacher qualifications and experience
- Add a search/filter function for finding specific teachers
- Add testimonials from parents about specific teachers