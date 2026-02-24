# Project Management Dashboard - Specification Document

## 1. Project Overview

- **Project Name**: TaskFlow - Project Management Dashboard
- **Project Type**: Web Application (React SPA)
- **Core Functionality**: A mini Jira/Asana clone featuring a Kanban board with drag-and-drop functionality, task creation, priority assignment, progress tracking, and team management
- **Target Users**: Small to medium teams managing projects and tasks

---

## 2. UI/UX Specification

### Layout Structure

**Main Layout**
- **Sidebar** (240px fixed width): Navigation, team members, quick actions
- **Main Content Area** (flex-grow): Kanban board or list views
- **Header** (64px height): Search bar, notifications, user profile

**Page Sections**
1. **Dashboard View**: Overview with progress stats and recent activity
2. **Kanban Board View**: Columns (To Do, In Progress, Review, Done) with draggable cards
3. **Team View**: Member list with assigned tasks

**Responsive Breakpoints**
- Desktop: 1200px+ (full sidebar)
- Tablet: 768px-1199px (collapsible sidebar)
- Mobile: <768px (hamburger menu, stacked columns)

### Visual Design

**Color Palette**
- **Background Dark**: `#0f0f23` (deep navy)
- **Surface**: `#1a1a2e` (card backgrounds)
- **Surface Elevated**: `#252542` (hover states)
- **Primary**: `#6366f1` (indigo - main actions)
- **Primary Hover**: `#818cf8`
- **Accent Success**: `#10b981` (green - completed)
- **Accent Warning**: `#f59e0b` (amber - in progress)
- **Accent Danger**: `#ef4444` (red - high priority)
- **Accent Info**: `#06b6d4` (cyan - medium priority)
- **Text Primary**: `#f8fafc`
- **Text Secondary**: `#94a3b8`
- **Text Muted**: `#64748b`
- **Border**: `#334155`

**Priority Colors**
- **Critical**: `#ef4444` (red)
- **High**: `#f97316` (orange)
- **Medium**: `#06b6d4` (cyan)
- **Low**: `#10b981` (green)

**Typography**
- **Font Family**: `'Outfit', sans-serif` (headings), `'DM Sans', sans-serif` (body)
- **Heading 1**: 32px, 700 weight
- **Heading 2**: 24px, 600 weight
- **Heading 3**: 18px, 600 weight
- **Body**: 14px, 400 weight
- **Small**: 12px, 400 weight

**Spacing System**
- Base unit: 4px
- XS: 4px, SM: 8px, MD: 16px, LG: 24px, XL: 32px, 2XL: 48px

**Visual Effects**
- Card shadows: `0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2)`
- Hover elevation: `0 10px 15px -3px rgba(0, 0, 0, 0.4)`
- Border radius: 8px (cards), 6px (buttons), 12px (modals)
- Transitions: 200ms ease-out

### Components

**Sidebar**
- Logo/Brand at top
- Navigation items with icons (Dashboard, Board, Team)
- Active state: Primary color background with opacity
- Team members avatars at bottom (clickable)

**Kanban Column**
- Header with column title and task count badge
- Scrollable task card container
- "Add Task" button at bottom
- Drop zone highlight on drag over

**Task Card**
- Title (truncated if long)
- Priority indicator (colored left border)
- Tags/Labels
- Assignee avatar(s)
- Due date (if set)
- Comment count icon
- Hover: Slight lift effect, show quick actions

**Task Modal (Create/Edit)**
- Title input
- Description textarea
- Priority selector (dropdown with color indicators)
- Assignee multi-select
- Due date picker
- Tags input
- Column/Status selector
- Save/Cancel buttons

**Team Member Card**
- Avatar (large)
- Name
- Role/Title
- Task count indicator
- Status indicator (online/offline)

**Progress Tracker**
- Circular progress rings for each status
- Percentage labels
- Animated on load

**Buttons**
- Primary: Solid primary color
- Secondary: Border with transparent background
- Ghost: No border, hover shows background
- Icon buttons: Circular, 40px

**Form Inputs**
- Dark background (`#1e1e3f`)
- Border on focus (primary color)
- Placeholder text in muted color

---

## 3. Functionality Specification

### Core Features

**1. Kanban Board**
- Four default columns: "To Do", "In Progress", "Review", "Done"
- Drag and drop tasks between columns
- Drag and drop to reorder tasks within columns
- Visual feedback during drag (card opacity, drop zone highlight)
- Persist column order in state

**2. Task Management**
- Create new task with modal form
- Edit existing task (click to open modal)
- Delete task (with confirmation)
- Required fields: Title, Priority
- Optional fields: Description, Assignee, Due Date, Tags

**3. Priority System**
- Four levels: Critical, High, Medium, Low
- Visual indicator on task cards (colored left border)
- Filter tasks by priority
- Sort by priority option

**4. Progress Tracking**
- Auto-calculated based on tasks in "Done" column
- Visual progress bars/rings per column
- Overall project completion percentage
- Task count per column displayed in headers

**5. Team View**
- List of team members with avatars
- Show tasks assigned to each member
- Member task load indicator
- Click member to filter board by their tasks

**6. Search & Filter**
- Search tasks by title/description
- Filter by priority
- Filter by assignee
- Filter by status/column

### User Interactions

**Drag and Drop**
- Grab task card by header area
- Drag over columns to see drop zone
- Release to drop in new position
- Animation on drop

**Task Creation**
- Click "+" button in column or global "New Task" button
- Modal opens with empty form
- Fill required fields
- Click "Create" to add task to "To Do" column

**Task Editing**
- Click on task card
- Modal opens with populated form
- Edit fields
- Click "Save" to update

### Data Handling

- All data stored in React state (localStorage persistence)
- Initial mock data for demonstration
- Data structure:
```javascript
{
  tasks: [
    {
      id: string,
      title: string,
      description: string,
      priority: 'critical' | 'high' | 'medium' | 'low',
      status: 'todo' | 'inprogress' | 'review' | 'done',
      assigneeIds: string[],
      dueDate: string | null,
      tags: string[],
      createdAt: string,
      updatedAt: string
    }
  ],
  team: [
    {
      id: string,
      name: string,
      avatar: string,
      role: string,
      online: boolean
    }
  ]
}
```

### Edge Cases
- Empty columns show placeholder message
- Long task titles truncated with ellipsis
- Due dates past shown in red
- Confirm before deleting tasks
- Handle drag cancel (ESC key)

---

## 4. Acceptance Criteria

### Visual Checkpoints
- [ ] Dark theme with navy/indigo color scheme applied
- [ ] Sidebar displays with navigation and team members
- [ ] Kanban board shows 4 columns with proper headers
- [ ] Task cards display with priority color indicators
- [ ] Drag and drop shows visual feedback
- [ ] Modals open/close smoothly with animations
- [ ] Progress rings animate on load

### Functional Checkpoints
- [ ] Can create new task via modal
- [ ] Can edit existing task
- [ ] Can delete task with confirmation
- [ ] Can drag task between columns
- [ ] Can reorder tasks within column
- [ ] Progress updates when tasks move to "Done"
- [ ] Team view shows members with their tasks
- [ ] Search filters tasks in real-time
- [ ] Priority filter works correctly
- [ ] Data persists after page refresh (localStorage)

### Technical Checkpoints
- [ ] React app builds without errors
- [ ] No console errors on page load
- [ ] Smooth animations (60fps)
- [ ] Responsive on tablet/mobile views

---

## 5. Tech Stack

- **Framework**: React 18 with Vite
- **State Management**: React Context + useReducer
- **Drag & Drop**: @hello-pangea/dnd (maintained fork of react-beautiful-dnd)
- **Styling**: CSS Modules or Styled Components
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Persistence**: localStorage

---

## 6. File Structure

```
/src
  /components
    /Board
      Board.jsx
      Column.jsx
      TaskCard.jsx
    /Modal
      TaskModal.jsx
    /Sidebar
      Sidebar.jsx
    /Team
      TeamView.jsx
      MemberCard.jsx
    /Common
      Button.jsx
      ProgressRing.jsx
      SearchBar.jsx
      PriorityBadge.jsx
  /context
    ProjectContext.jsx
  /hooks
    useLocalStorage.js
  /styles
    globals.css
    variables.css
  /utils
    mockData.js
  App.jsx
  main.jsx
index.html
```

