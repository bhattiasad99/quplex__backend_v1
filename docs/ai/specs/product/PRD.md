# Quplex PRD — AI-First Quality Management System

**Version:** 1.0
**Primary Audience:** AI coding agents, product owner, engineering team
**Product Stage:** MVP + Future Requirements
**Primary Market:** Pakistan local market
**Initial Customer Segment:** Small hospitals and clinics
**Future Expansion Segments:** Schools, labs, manufacturing companies, service businesses, and regulated SMEs

---

# 1. Product Summary

## 1.1 Product Name

**Quplex**

## 1.2 Product Category

AI-first Quality Management System, focused on SOPs, training, forms, audits, operational quality, and compliance readiness.

## 1.3 Core Promise

Quplex helps small clinics run quality, SOP, training, audit, and compliance workflows without hiring a full quality department.

## 1.4 Product Vision

Quplex should become an AI-assisted quality operating system for organizations that need structured operations, SOP discipline, employee training, form-based quality checks, and compliance readiness, but do not have the budget or internal expertise to operate a mature quality department.

The first version is built for small hospitals and clinics in Pakistan. However, the system must be designed so that it can later support schools, labs, manufacturing companies, and other regulated SMEs without a major rewrite.

## 1.5 AI-First Philosophy

Quplex is not just a normal QMS with a chatbot attached. AI agents are a core product layer.

AI agents should help users:

* Generate SOPs, policies, procedures, forms, and trainings.
* Review SOPs and forms for clarity, completeness, and compliance gaps.
* Recommend trainings based on SOP changes, form scores, or operational issues.
* Analyze form submissions and identify recurring issues.
* Suggest tasks and corrective actions.
* Chat with employees using organization-specific knowledge.
* Help quality teams reduce manual thinking and administrative workload.

AI must operate with strong transparency, approval flows, audit logs, and organization-level data isolation.

---

# 2. Target Market

## 2.1 Initial Target Segment

Small hospitals and clinics in Pakistan.

These organizations usually have:

* Limited or no dedicated quality department.
* Weak SOP discipline.
* Manual training records.
* Paper-based forms and scattered WhatsApp/Excel workflows.
* Internal audit pressure.
* Some awareness of healthcare compliance, but not enough structured tooling.
* Budget constraints.

## 2.2 Future Target Segments

Quplex should later support:

* Schools
* Labs
* Manufacturing companies
* Service companies
* Healthcare groups
* Multi-site organizations
* Gulf and international SMEs

## 2.3 Market Expansion Requirement

Although the first version is for Pakistan, the architecture and product model must not hardcode Pakistan-only assumptions.

The product should later support:

* Multiple compliance standards.
* Multiple industries.
* Multiple countries.
* Multi-site organizations.
* Configurable workflows.
* Configurable compliance scoring.
* Industry-specific templates.

---

# 3. Core Product Principles

## 3.1 Simplicity First

Small hospitals should be able to use Quplex without hiring a quality consultant.

The system must avoid complex enterprise UX in the MVP.

## 3.2 AI as Assistant, Not Uncontrolled Actor

AI can suggest, draft, review, summarize, and recommend. AI should not modify important compliance, SOP, training, or audit records without human approval.

## 3.3 Strong Auditability

Every important system action must be traceable.

This includes:

* User-created actions
* AI-generated suggestions
* AI-approved actions
* Automation-triggered assignments
* Training lifecycle events
* SOP version changes
* Form version changes
* Permission changes

## 3.4 SaaS Multi-Tenancy

Quplex is a SaaS product.

The platform must clearly separate:

* Internal Quplex Super Admin area
* Client organization admin area
* Client user application area

Organization data must never leak across tenants.

## 3.5 Dynamic Roles From MVP

The client-side app should support custom roles and action-level permissions from the MVP.

This is not controlled from the Quplex internal Super Admin panel. Organization Owners/Admins configure roles within their own organization.

## 3.6 Versioning Over Mutation

Critical records such as forms and SOP documents must not be silently overwritten after publication.

When changes are made, the system should create a new version or republished version so users can clearly distinguish between older and newer content.

---

# 4. Product Areas

Quplex has the following product areas:

1. Authentication and Session Management
2. Security and Audit Infrastructure
3. Super Admin Management
4. Organizations, Sites, Users, Departments
5. Dynamic Role-Based Access Control
6. Forms
7. SOP Handbook
8. Trainings
9. Automations
10. AI Agents
11. Task Manager
12. Compliance Tracking
13. Risk Management
14. CAPA
15. FMEA

---

# 5. MVP Scope

## 5.1 MVP Must-Have Modules

The first sellable MVP must include:

* Authentication
* Session-based login/logout
* Organizations and users
* Sites with default site support
* Departments
* Dynamic roles and permissions
* Forms
* SOP Handbook
* Trainings
* AI agents
* Hardcoded/selectable automations
* Basic task manager
* Audit logging

## 5.2 Phase 2 Modules

The following should be designed for but not fully built in MVP:

* Compliance tracker
* Compliance score and timeline
* Dashboards
* Risk Management
* CAPA
* FMEA
* Advanced department-restricted permissions
* Procedure flowchart builder
* Dynamic RACI and responsibility mapping
* Approval workflows for form submissions
* Google Meet/Zoom integrations
* Certificates
* Advanced reporting

## 5.3 MVP Non-Goals

The MVP must not overbuild:

* No full compliance dashboard.
* No full CAPA workflow.
* No FMEA module.
* No complex conditional form logic.
* No video conferencing integration.
* No certificates.
* No full audit management system unless required by forms/training/SOP flows.
* No legal/medical advice from AI.
* No marketplace.
* No multi-country compliance library in MVP.

---

# 6. Platform Structure

## 6.1 System Areas

Quplex has three major areas:

### 6.1.1 Super Admin Area

Used internally by the Quplex team.

Super Admin can:

* Manage client organizations.
* Add first owner user for an organization.
* View platform-level logs where appropriate.
* Manage SaaS-level configuration.
* Access support/debugging tools.

Super Admin should not be confused with a client organization admin.

### 6.1.2 Client Admin Area

Used by organization owners/admins and any custom roles with admin permissions.

Client Admin Area includes configuration features such as:

* Organization settings
* Site settings
* Department settings
* User management
* Role and permission management
* Automation configuration
* Data access settings for AI agents

### 6.1.3 Client App Area

Used by normal organization users.

Client App Area includes operational features such as:

* Assigned forms
* Submitted forms
* SOP viewing
* Trainings
* Quizzes
* Training forums
* Tasks
* AI assistant/chat

Access to Admin Area or App Area is determined by action-level permissions, not by hardcoded UI assumptions.

---

# 7. User Types and Role Model

## 7.1 Platform-Level Role

### Super Admin

Internal Quplex team role.

Super Admin can:

* Create and manage organizations.
* Create the first owner user for an organization.
* View internal operational logs.
* Help troubleshoot tenant issues.
* Manage platform-level settings.

Super Admin is not part of client organization hierarchy.

## 7.2 Organization-Level Roles

At the client organization level, roles are dynamic.

Initial default roles should include:

| Role     | Description                                                                                                                          |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Owner    | Full organization control. Can manage organization settings, users, roles, permissions, and billing-related configuration later.     |
| Admin    | Can manage configured organization modules depending on permissions. Cannot delete the organization unless explicitly allowed later. |
| Viewer   | Read-only access to allowed modules.                                                                                                 |
| Employee | Can complete assigned forms, trainings, tasks, and view allowed SOPs.                                                                |

## 7.3 Custom Roles

Organization Owner/Admin can create custom roles.

Examples:

* Quality Manager
* Department Head
* Supervisor
* Trainer
* Nurse
* Lab Technician
* Auditor
* HR Officer

Custom roles must be permission-based.

## 7.4 Action-Level Permissions

Permissions should be fine-grained.

Examples:

* `departments.create`
* `departments.update`
* `departments.archive`
* `forms.create`
* `forms.publish`
* `forms.assign`
* `forms.submit`
* `forms.view_submissions`
* `sop.create`
* `sop.review`
* `sop.publish`
* `sop.archive`
* `training.create`
* `training.assign`
* `training.conduct`
* `training.mark_attendance`
* `roles.create`
* `roles.assign_permissions`
* `ai.use_chat`
* `ai.approve_suggestion`
* `automation.configure`
* `audit_logs.view`

## 7.5 Department and Role Complexity

The MVP must support:

* A user can belong to multiple organizations.
* A user can belong to multiple departments inside an organization.
* Organization settings can control whether multiple department membership is allowed.
* Department assignment is optional by configuration.
* Roles can be organization-wide.

Future versions should support:

* Department-scoped roles.
* Roles that can act across all departments.
* Roles that can act only within selected departments.
* Roles that can act only in the user’s own department.

## 7.6 Acceptance Criteria

### Dynamic Role Creation

**Given** an organization Owner has permission to manage roles
**When** the Owner creates a custom role with selected permissions
**Then** the system should save the role inside that organization only.

**Given** a user belongs to Organization A
**When** the user is assigned a custom role in Organization A
**Then** the role must not apply to Organization B.

### Permission-Based UI Access

**Given** a user has `departments.create` permission
**When** the user opens the admin area
**Then** the user should be able to access department creation.

**Given** a user does not have `departments.create` permission
**When** the user opens the admin area
**Then** the user should not see or use department creation.

---

# 8. Organizations, Sites, and Departments

## 8.1 Organizations

Organizations represent client tenants.

Each organization can have:

* Users
* Sites
* Departments
* Roles
* Forms
* SOPs
* Trainings
* Tasks
* AI configuration
* Automations

## 8.2 Sites

A site represents a physical or logical location.

Examples:

* Main Clinic
* Lab Wing
* Branch 1
* School Campus A

## 8.3 Default Site

Every organization should have a default site automatically created or assumed.

Even if the organization does not actively use sites, the system should map relevant records to a default site internally.

## 8.4 Multiple Sites

Organizations can have multiple sites.

MVP should primarily use site-level organization for departments and operational flows.

## 8.5 Departments

Departments belong to a site in the MVP.

Future versions may support departments that are shared across organization/site boundaries if needed.

Examples:

* Nursing
* Reception
* Pharmacy
* Laboratory
* HR
* Quality
* Administration

## 8.6 Department Archive Behavior

Departments should not be hard deleted in MVP.

When a department is archived:

* The department becomes inactive.
* Attached items should become locked/deactivated as appropriate.
* Existing historical records remain viewable by authorized users.
* New assignments should not be made to archived departments.
* SOPs/forms/trainings attached only to archived departments should become inactive or require reassignment before reuse.

## 8.7 Acceptance Criteria

### Default Site

**Given** a Super Admin creates a new organization
**When** no site is manually added
**Then** the system should create or assume a Default Site for that organization.

### Department Archive

**Given** a department has users, SOPs, forms, or trainings attached
**When** an admin archives the department
**Then** the department should become inactive instead of being deleted.

**Given** a department is archived
**When** a user tries to assign a new form, SOP, or training to it
**Then** the system should block the assignment.

---

# 9. Authentication and Sessions

## 9.1 MVP Authentication

MVP should support:

* Email/password login
* Logout
* Session ID
* Session persistence
* Server-side session storage

## 9.2 Future Authentication

Future versions may support:

* Magic links
* OTP login
* SSO
* MFA

## 9.3 Session Persistence

Users should remain logged in until logout, unless the system later introduces configurable expiry for security reasons.

## 9.4 Session Storage

Sessions should be stored server-side using Upstash Redis or equivalent Redis-compatible session storage.

## 9.5 Acceptance Criteria

### Login

**Given** a registered user enters valid credentials
**When** the user submits the login form
**Then** the system should create a server-side session and return an authenticated session cookie.

### Logout

**Given** a user is logged in
**When** the user logs out
**Then** the system should invalidate the session and prevent reuse of the old session ID.

### Session Persistence

**Given** a user is logged in
**When** the user refreshes the browser or returns later
**Then** the user should remain authenticated until logout unless the session is invalidated.

---

# 10. Security and Audit Infrastructure

## 10.1 MVP Security Features

The MVP should include:

* Session-based authentication
* Authorization checks on every protected action
* Organization-level data isolation
* Server-side audit logging
* Idempotency where needed
* IP tracking where useful for audit/security

Rate limiting is not a priority for MVP unless needed for login protection or AI cost protection.

## 10.2 Idempotency

The product owner does not want to manually define every idempotent action.

Engineering/AI agents should apply idempotency wherever duplicate submission can create serious problems.

Likely idempotency candidates:

* Create organization
* Create first owner user
* Create form
* Publish form version
* Submit form
* Create SOP version
* Create training
* Assign training
* RSVP training
* Create task from automation
* Approve AI-generated action

## 10.3 Audit Log Requirements

Audit logs should capture:

* Actor type: user, AI agent, automation, system, super admin
* Actor ID
* Organization ID
* Action type
* Target entity type
* Target entity ID
* Before/after metadata where appropriate
* Timestamp
* IP address where available
* Approval state if action was AI-generated

## 10.4 Acceptance Criteria

### Organization Isolation

**Given** a user belongs to Organization A
**When** the user requests forms, SOPs, trainings, tasks, or AI responses
**Then** the system must only return data from Organization A unless the user explicitly switches to another allowed organization.

### Audit Logging

**Given** a user publishes an SOP version
**When** the publish action succeeds
**Then** the system should create an audit log entry with actor, organization, action, entity, and timestamp.

### AI Transparency

**Given** an AI agent suggests creating a training
**When** a human approves the suggestion
**Then** the system should log both the AI suggestion and the human approval.

---

# 11. Forms Module

## 11.1 Purpose

Forms allow organizations to collect structured operational, quality, audit, and training-related data.

Examples:

* Daily cleaning checklist
* Infection control checklist
* Patient feedback form
* Incident report
* Staff competency assessment
* Equipment maintenance checklist
* Training quiz

## 11.2 MVP Field Types

MVP forms should support:

* Text
* Paragraph
* Number
* Date
* Checkbox
* Radio
* File upload
* Score
* Yes/No
* Multi-entry input

## 11.3 Multi-Entry Input

Multi-entry input means the user can add multiple rows/entries under one form field or section.

Example:

A maintenance checklist may allow the user to add multiple equipment items checked during the visit.

## 11.4 Scoring

Forms should support scoring where needed.

In MVP, scoring is especially important for quizzes and quality checks.

## 11.5 Conditional Logic

Conditional form logic is not part of MVP.

Future versions may support logic such as:

* If answer is “No”, show follow-up question.
* If score is below threshold, require corrective note.
* If department is X, show department-specific section.

## 11.6 Form Scheduling

Forms can be scheduled.

Scheduling may be:

* One-time
* Recurring

## 11.7 Form Assignment

Forms can be assigned to multiple target types:

* Specific users
* Roles
* Departments
* Sites
* Whole organization

Multiple assignment targets should be supported.

Example:

A form can be assigned to:

* Nursing Department
* Specific supervisor users
* Admin role

## 11.8 Form Submission Editing

Submitted forms should not be edited directly after submission.

If a form definition needs to change, the system should create or publish a new version.

Submitted responses should remain tied to the version of the form that was active at the time of submission.

## 11.9 Form Deactivation

When a form is deactivated:

* Existing assignments remain historically visible.
* Future schedules stop.
* Users can view historical submissions if they have permission.
* Users cannot submit new responses against the deactivated form.

## 11.10 Approval Flow

Form submission approval is not MVP.

Future versions may support approval workflows.

## 11.11 Acceptance Criteria

### Create Form

**Given** a user has `forms.create` permission
**When** the user creates a form with valid fields
**Then** the system should save the form as a draft.

### Publish Form

**Given** a form is in draft state
**When** a user with `forms.publish` permission publishes it
**Then** the system should create a published version available for assignment.

### Submit Assigned Form

**Given** a user has an active assigned form
**When** the user submits valid responses
**Then** the system should store the submission against the active form version.

### Prevent Editing Submission

**Given** a user has submitted a form
**When** the user tries to edit the submitted response
**Then** the system should block direct editing unless a future correction workflow is implemented.

### Deactivate Form

**Given** a published form has active schedules
**When** a user deactivates the form
**Then** future schedules should stop and new submissions should be blocked.

---

# 12. SOP Handbook

## 12.1 Purpose

The SOP Handbook stores structured operational knowledge for the organization.

It includes:

* SOPs
* Policies
* Procedures
* Rules

Future versions should include:

* Dynamic RACI
* Responsibility mapping
* Procedure flowchart builder

## 12.2 Document Types

Policy and procedure are separate document types under the SOP Handbook.

Example structure:

* SOP Handbook

  * Policies
  * Procedures
  * Rules
  * SOPs

## 12.3 Versioning

SOP Handbook items must support versioning.

When a document is updated:

* A new version should be created or published.
* Old versions should remain viewable by authorized users.
* Old versions should be archived, not deleted.

## 12.4 Access

SOPs can be assigned or restricted by:

* Department
* Role
* User
* Site
* Organization

## 12.5 Attachments

SOP Handbook items should support attachments.

Examples:

* PDFs
* Images
* Supporting documents
* Checklists
* Reference files

## 12.6 Acknowledgement

SOP acknowledgement is not handled directly by the SOP Handbook in MVP.

Acknowledgement should be part of the Trainings module.

Example:

A training can include an SOP and require the attendee to read it and complete a quiz or mark attendance.

## 12.7 AI-Assisted SOP Generation

AI agents should help create SOP Handbook items in an agentic way.

Example interaction:

User: “Build me an SOP and related training for hand hygiene in a small clinic.”

AI should suggest:

* SOP draft
* Related policy/procedure if needed
* Training plan
* Quiz questions
* Forms/checklists
* Task recommendations

The user can then refine:

* “Too lengthy for my team.”
* “This is too vague.”
* “Make it closer to PHC expectations.”
* “I want fewer forms.”

The AI should iterate until the user approves generation.

## 12.8 Acceptance Criteria

### Create SOP Draft

**Given** a user has `sop.create` permission
**When** the user creates an SOP Handbook item
**Then** the system should save it as a draft with a selected document type.

### Publish SOP Version

**Given** an SOP draft is ready
**When** a user with publish permission publishes it
**Then** the system should create a published version and archive older active versions if applicable.

### View Old SOP Version

**Given** a user has permission to view SOP history
**When** the user opens a previous SOP version
**Then** the system should show the archived version as read-only.

### AI SOP Suggestion

**Given** a user asks AI to generate an SOP package
**When** the AI creates suggestions
**Then** the system should show the suggestions for human review before creating official records.

---

# 13. Trainings Module

## 13.1 Purpose

Trainings help organizations educate staff, track attendance, assess understanding, and connect SOPs/forms/materials to real operational learning.

## 13.2 Training vs Curriculum

A training is an event or repeatable training program where learning happens.

A curriculum is the optional “what to train on” structure inside a training.

A training can include:

* Curriculum
* SOPs
* Forms
* Quizzes
* Materials
* Learning objectives
* Comments/questions

## 13.3 Training Types

MVP supports:

* Online training without external meeting integration
* Offline/in-person training

Do not include Google Meet, Zoom, or other meeting integrations in MVP.

## 13.4 Training Scheduling

Trainings can be:

* One-time
* Recurring
* Multi-session

A training may have multiple dates/sessions.

## 13.5 Training Lifecycle

Training should have a lifecycle.

Suggested lifecycle:

1. Draft
2. Scheduled
3. Notifications sent
4. RSVP open
5. Confirmed attendees visible
6. Training in progress
7. Attendance marked
8. Quiz completed if applicable
9. Completed
10. Missed/failed users identified
11. Retraining optionally scheduled

## 13.6 Training Assignment

Trainings can be assigned to:

* Users
* Roles
* Departments
* Sites
* Whole organization
* Optional attendees
* Conductors/trainers

## 13.7 RSVP

Assigned users should be able to RSVP to trainings where required.

The conductor should be able to see:

* Who was notified
* Who missed notifications
* Who RSVP’d
* Who attended
* Who RSVP’d but missed
* Who failed quiz if applicable

## 13.8 Attendance

For MVP, attendees can mark their own attendance.

Future versions may support:

* Conductor-marked attendance
* QR code attendance
* Admin correction
* Location-based attendance

## 13.9 Quizzes

Trainings can include quizzes, but quizzes are optional.

If a quiz is included:

* The training can define pass/fail rules.
* The training can define a minimum acceptable score.
* The result should be recorded.

## 13.10 Certificates

Certificates are not part of MVP.

## 13.11 Training Forum

Training forum/comments/questions are part of MVP.

The forum should allow users to ask questions or comment on training materials.

## 13.12 Acceptance Criteria

### Create Training

**Given** a user has `training.create` permission
**When** the user creates a training with title, schedule, conductor, and assignment targets
**Then** the system should save the training as draft or scheduled depending on selected state.

### Attach SOP to Training

**Given** a training is being configured
**When** the user attaches one or more SOPs
**Then** attendees should be able to view those SOPs from the training page.

### RSVP Training

**Given** a user is assigned to a scheduled training
**When** the user RSVPs
**Then** the system should record the RSVP status and show it to the conductor.

### Mark Attendance

**Given** a training session is active or completed
**When** an attendee marks attendance
**Then** the system should record the attendance status for that session.

### Missed Training

**Given** a user RSVP’d but did not attend
**When** the conductor views missed users
**Then** the system should show the user as “RSVP’d but missed” and allow retraining selection.

### Quiz Pass/Fail

**Given** a training has a quiz with minimum score
**When** an attendee completes the quiz
**Then** the system should calculate pass/fail and store the score.

---

# 14. Automations

## 14.1 MVP Automation Model

MVP automations should be hardcoded system automations that admins can select/configure.

Do not build a full no-code automation builder in MVP.

## 14.2 MVP Automations

MVP should support these selectable automations:

1. New user joins department → assign training
2. New user joins role → assign role training
3. Form score below threshold → assign training
4. SOP updated → assign training to selected people/groups

## 14.3 Training Assignment From Automations

Automation-triggered training assignment should not always mean immediate training.

The admin should be able to configure:

* When training should be completed
* Number of days after trigger
* Notification timing
* RSVP requirement
* Who conducts training
* Whether retraining can be scheduled for missed users

Example:

If a new nurse joins the Nursing department, assign “Infection Control Orientation” training due within 7 days.

## 14.4 Automation Logs

Automation history/logs are required.

Logs should be visible to authorized organization admins and Super Admins.

## 14.5 Acceptance Criteria

### Department Join Automation

**Given** an automation exists for department onboarding training
**When** a user is added to the configured department
**Then** the system should assign the configured training to the user with the configured due period.

### Form Score Automation

**Given** a form score threshold automation is active
**When** a user submission score falls below the configured threshold
**Then** the system should assign or recommend the configured training according to automation settings.

### SOP Updated Automation

**Given** an SOP update automation is active
**When** a selected SOP is updated and published
**Then** the system should assign training to configured users, roles, departments, or sites.

### Automation Logging

**Given** an automation runs
**When** it creates a training assignment or notification
**Then** the system should create a log entry with trigger, target users, result, and timestamp.

---

# 15. AI Agents

## 15.1 Purpose

AI agents are a must-have MVP module.

AI agents should reduce the burden of quality management by helping users create, review, analyze, and operate quality workflows.

## 15.2 MVP AI Capabilities

AI agents should support:

* Generate SOPs
* Review SOPs
* Generate forms
* Analyze form submissions
* Recommend trainings
* Detect compliance gaps
* Chat with employees
* Create tasks after approval
* Summarize audit failures
* Suggest CAPA actions

## 15.3 Human Approval Requirement

AI-generated actions that modify official records must require human approval.

AI can draft and suggest. Humans approve.

Examples requiring approval:

* Creating official SOPs
* Publishing SOP versions
* Creating forms
* Assigning trainings
* Creating tasks
* Suggesting compliance gap actions
* Creating CAPA-related records in future

## 15.4 AI Interaction Modes

AI should work through:

* Chat interface
* Buttons/workflows
* QA form-style interactions

Example QA interaction:

AI asks the admin targeted questions before generating SOPs, forms, or trainings.

## 15.5 Organization-Aware AI

AI agents must be organization-aware.

They must only access data available to the current user and current organization context.

## 15.6 AI Data Access Setting

The client admin area should include a configuration checkbox or setting that controls AI data access rights.

Example setting:

“Allow AI assistant to use organization SOPs, forms, trainings, and submissions for answers and recommendations.”

This setting should respect user permissions and organization boundaries.

## 15.7 AI Guardrails

AI must follow these guardrails:

* Do not give medical or legal advice.
* Do not modify compliance records without approval.
* Cite source SOP/form/training when giving answers.
* Never expose another organization’s data.
* Clearly mark generated content as AI-generated until approved.
* Log AI suggestions and approvals.
* Do not fabricate organization policies.
* If no source exists, state that no internal source was found.
* Ask for clarification when required for operational accuracy.

## 15.8 AI Transparency

Every AI action should be traceable.

The system should store:

* Prompt/request summary
* AI output summary
* Sources used
* User who requested it
* Human approval status
* Final action taken
* Timestamp

## 15.9 AI Workflow Example: SOP Package Generation

### User Goal

Admin wants to create a hand hygiene quality package.

### Flow

1. User asks AI: “Build hand hygiene SOP and training for a small clinic.”
2. AI asks clarifying questions or uses known organization context.
3. AI suggests:

   * SOP
   * Policy
   * Procedure
   * Training curriculum
   * Quiz
   * Checklist form
   * Recommended automation
4. User says: “Too difficult and lengthy for my team.”
5. AI simplifies the package.
6. User says: “I want to pass PHC-style expectations but don’t want too many forms.”
7. AI creates a lean compliance-ready version.
8. User approves.
9. System creates draft records, not published records.
10. User reviews and publishes manually.

## 15.10 Acceptance Criteria

### AI SOP Generation

**Given** a user has permission to use AI for SOP generation
**When** the user asks AI to generate an SOP package
**Then** AI should return draft suggestions for SOPs, trainings, forms, and related tasks.

### Human Approval

**Given** AI suggests creating a form
**When** the user approves the suggestion
**Then** the system should create the form as a draft and log both the AI suggestion and approval.

### Source Citation

**Given** AI answers a question using organization content
**When** the answer references SOPs, trainings, or forms
**Then** the answer should cite the internal source records used.

### Data Isolation

**Given** AI is answering a user from Organization A
**When** the AI retrieves internal context
**Then** it must not retrieve or expose content from Organization B.

---

# 16. Task Manager

## 16.1 Purpose

The task manager supports basic operational follow-up.

Tasks can be manually created or automatically created by forms, trainings, automations, audits, CAPA, and AI agents.

## 16.2 MVP Task Fields

MVP tasks should include:

* Title
* Description
* Assignee
* Due date
* Status
* Priority
* Comments
* Related entity reference

Related entity examples:

* Form submission
* Training
* SOP
* Automation
* AI suggestion
* Future CAPA record

## 16.3 Kanban Board

MVP should include a Kanban board.

Suggested statuses:

* To Do
* In Progress
* Blocked
* Review
* Done

## 16.4 Acceptance Criteria

### Create Task

**Given** a user has `tasks.create` permission
**When** the user creates a task with title and assignee
**Then** the system should save the task and show it in the assignee’s task list.

### Auto-Created Task

**Given** an automation or AI-approved action creates a task
**When** the task is created
**Then** the task should reference the source entity that triggered it.

### Kanban Movement

**Given** a user has permission to update a task
**When** the user moves the task to another Kanban status
**Then** the system should update the task status and log the change.

---

# 17. Compliance Tracking — Future Requirement

## 17.1 Purpose

Compliance tracking is Phase 2.

A compliance record may represent:

* A compliance program
* A checklist
* A bundle of forms, SOPs, trainings, and tasks
* A formal standard like ISO 9001 or PHC-style expectations
* A custom internal standard

## 17.2 Multiple Compliance Standards

An organization can have multiple compliance standards.

Example:

* Internal Hospital Quality Standard
* PHC Readiness
* ISO 9001 Preparation
* Infection Control Program

## 17.3 Compliance Score

Compliance should eventually have a configurable score.

Score inputs may include:

* Form completion
* SOP acknowledgement through trainings
* Training completion
* Quiz scores
* CAPA closure
* Audit results
* Task completion
* Overdue items

## 17.4 Timeline

Compliance tracking should eventually include a timeline of progress and events.

Examples:

* SOP published
* Training assigned
* Training completed
* Form score dropped
* Remedial training assigned
* CAPA created
* CAPA closed

## 17.5 MVP Design Constraint

Even though full compliance tracking is Phase 2, MVP modules should store enough structured data to support future compliance scoring.

AI agents should be allowed to detect possible compliance gaps, but not create official compliance records without approval.

---

# 18. Risk Management, CAPA, and FMEA — Future Requirements

## 18.1 Risk Management

Risk Management is Phase 2.

Future module may include:

* Risk register
* Risk matrix
* Likelihood score
* Impact score
* Risk owner
* Mitigation plan
* Review date

## 18.2 CAPA

CAPA is Phase 2.

The exact CAPA flow is not finalized yet.

Potential future flow:

Issue → Root Cause → Corrective Action → Preventive Action → Owner → Due Date → Verification → Closure

Agents must not implement this in MVP unless explicitly requested.

## 18.3 FMEA

FMEA is Phase 2.

Future FMEA may include:

* Failure mode
* Effect
* Cause
* Severity
* Occurrence
* Detection
* RPN
* Recommended action

---

# 19. Notifications

## 19.1 MVP Notification Needs

Notifications are important for trainings and automations.

MVP should support internal app notifications at minimum.

Notification triggers:

* Training assigned
* Training due soon
* RSVP required
* Training schedule updated
* Training missed
* SOP updated and training assigned
* Form score below threshold and training assigned
* Task assigned
* AI suggestion awaiting approval

## 19.2 Missed Notification Tracking

Conductors should be able to view users who missed notifications where possible.

At minimum, system should track:

* Notification created
* Notification sent/shown
* User seen/read if available
* RSVP status
* Attendance status

---

# 20. Reporting and Logs

## 20.1 MVP Reports

MVP should include simple operational views, not full analytics dashboards.

Required views:

* My assigned forms
* Form submissions for a form
* Upcoming trainings
* Trainings assigned to me
* Trainings to be conducted by me
* Missed trainings
* My tasks
* Automation logs
* AI suggestion/approval logs

## 20.2 Future Reports

Future reports may include:

* Compliance score dashboard
* Department training completion
* SOP acknowledgement coverage
* Form performance trends
* Recurring issue detection
* Audit readiness report
* CAPA aging report

---

# 21. Technical Direction

## 21.1 Frontend

* Next.js for Quplex app
* TanStack Start for admin panel

## 21.2 Backend

* NestJS backend
* Monolith architecture for MVP

## 21.3 Database

* PostgreSQL using NeonDB
* TypeORM

## 21.4 Cache/Session/Jobs

* Upstash Redis

## 21.5 AI Stack

AI provider and orchestration stack are undecided.

Possible options:

* OpenAI
* Azure OpenAI
* LangGraph
* LangChain
* Custom agent orchestration

Agents must not assume a final AI stack unless project owner decides later.

## 21.6 Docker

Docker should be used for local development and deployment consistency where useful.

## 21.7 Architecture Choice

Use monolith for MVP.

Do not use microservices in MVP.

The monolith should still be modular internally so future extraction is possible if needed.

Suggested backend modules:

* AuthModule
* OrganizationsModule
* SitesModule
* DepartmentsModule
* UsersModule
* RolesPermissionsModule
* FormsModule
* SopHandbookModule
* TrainingsModule
* AutomationsModule
* AiAgentsModule
* TasksModule
* AuditLogsModule
* NotificationsModule

---

# 22. AI Coding Agent Guidelines

These rules are for AI coding agents implementing this PRD.

## 22.1 General Rules

* Do not overbuild beyond MVP scope.
* Preserve future scalability hooks where explicitly mentioned.
* Prefer simple, clean, modular monolith design.
* Do not invent complex compliance workflows not defined in this PRD.
* Do not add integrations unless explicitly requested.
* Do not hardcode Pakistan-only assumptions.
* Always enforce organization-level data isolation.
* Always check permissions server-side.
* Do not rely only on frontend hiding for security.

## 22.2 Feature Implementation Rules

For every major feature:

1. Read this PRD section.
2. Identify MVP requirement vs future requirement.
3. Implement only MVP requirement unless asked otherwise.
4. Add tests or test cases matching acceptance criteria.
5. Add audit logging for important state changes.
6. Apply idempotency where duplicate submissions can cause duplicate important records.
7. Respect dynamic permissions.
8. Keep entities controlled by the project owner if asked.

## 22.3 AI Feature Rules

When implementing AI features:

* AI output should be draft/suggestion first.
* Human approval required before official record creation.
* Store AI suggestion metadata.
* Cite internal sources when AI answers based on organization data.
* Never expose data across organizations.
* Respect admin AI data access setting.
* Do not provide medical/legal advice.
* Clearly mark AI-generated content.

## 22.4 UI Rules

* Separate admin/config workflows from normal app workflows.
* Permission controls decide what users can access.
* Keep hospital users in mind: simple labels, low complexity, fewer clicks.
* Avoid enterprise-heavy screens in MVP.
* Use clear states: draft, published, archived, active, inactive, scheduled, completed.

## 22.5 Testing Rules

Each module should have tests or documented test cases for:

* Access control
* Organization isolation
* Happy path
* Invalid input
* Archived/inactive records
* Version behavior
* Automation triggers
* Audit logging
* AI approval flow where applicable

---

# 23. MVP Epics

## Epic 1 — Authentication and Sessions

### Goal

Allow users to securely log in, persist sessions, and log out.

### User Stories

* As a user, I can log in using email and password.
* As a user, I stay logged in until I log out.
* As a user, I can log out and invalidate my session.

### Acceptance Criteria

Covered in Section 9.

---

## Epic 2 — Super Admin Organization Setup

### Goal

Allow internal Quplex team to create organizations and first owner users.

### User Stories

* As a Super Admin, I can create a client organization.
* As a Super Admin, I can create the first owner user for that organization.
* As a Super Admin, I can view organization setup logs.

### Acceptance Criteria

**Given** a Super Admin creates an organization
**When** valid organization details are submitted
**Then** the system should create the organization and default site.

**Given** an organization exists
**When** Super Admin creates the first owner user
**Then** the user should be assigned Owner role inside that organization.

---

## Epic 3 — Organization Users, Sites, and Departments

### Goal

Allow client organizations to manage users, sites, and departments.

### User Stories

* As an Owner/Admin, I can add users to my organization.
* As an Owner/Admin, I can assign users to departments.
* As an Owner/Admin, I can create multiple sites.
* As an Owner/Admin, I can archive departments.

### Acceptance Criteria

Covered in Section 8.

---

## Epic 4 — Dynamic Roles and Permissions

### Goal

Allow organizations to define custom roles and fine-grained access.

### User Stories

* As an Owner/Admin, I can create custom roles.
* As an Owner/Admin, I can assign permissions to roles.
* As an Owner/Admin, I can assign roles to users.
* As a user, I only see and perform actions allowed by my permissions.

### Acceptance Criteria

Covered in Section 7.

---

## Epic 5 — Forms

### Goal

Allow organizations to create, schedule, assign, submit, and view forms.

### User Stories

* As an authorized user, I can create a form.
* As an authorized user, I can publish a form.
* As an authorized user, I can assign a form to users, roles, departments, sites, or organization.
* As an assigned user, I can submit a scheduled form.
* As an authorized user, I can view submissions.
* As an authorized user, I can deactivate a form.

### Acceptance Criteria

Covered in Section 11.

---

## Epic 6 — SOP Handbook

### Goal

Allow organizations to create and manage SOPs, policies, procedures, and rules.

### User Stories

* As an authorized user, I can create SOP Handbook items.
* As an authorized user, I can publish new versions.
* As an authorized user, I can view archived versions.
* As an authorized user, I can attach files to SOP Handbook items.
* As an authorized user, I can use AI to draft SOP-related content.

### Acceptance Criteria

Covered in Section 12.

---

## Epic 7 — Trainings

### Goal

Allow organizations to create, assign, conduct, track, and discuss trainings.

### User Stories

* As a trainer/conductor, I can create a training.
* As a trainer/conductor, I can attach SOPs, forms, curriculum, learning objectives, quizzes, and materials.
* As an attendee, I can view assigned trainings.
* As an attendee, I can RSVP.
* As an attendee, I can mark attendance.
* As an attendee, I can complete optional quizzes.
* As a conductor, I can see missed users and select them for retraining.
* As a user, I can comment or ask questions in the training forum.

### Acceptance Criteria

Covered in Section 13.

---

## Epic 8 — Automations

### Goal

Allow admins to configure hardcoded/selectable automations that connect departments, roles, forms, SOPs, and trainings.

### User Stories

* As an Admin, I can enable department onboarding training automation.
* As an Admin, I can enable role-based training automation.
* As an Admin, I can enable low form score training automation.
* As an Admin, I can enable SOP update training automation.
* As an Admin, I can view automation logs.

### Acceptance Criteria

Covered in Section 14.

---

## Epic 9 — AI Agents

### Goal

Allow AI agents to assist with quality workflows while preserving transparency, approval, and safety.

### User Stories

* As a user, I can ask AI to generate SOPs.
* As a user, I can ask AI to review SOPs.
* As a user, I can ask AI to generate forms.
* As a user, I can ask AI to analyze submissions.
* As a user, I can ask AI to recommend trainings.
* As a user, I can chat with AI using allowed organization knowledge.
* As an Admin, I can approve or reject AI-generated actions.

### Acceptance Criteria

Covered in Section 15.

---

## Epic 10 — Task Manager

### Goal

Allow users and system workflows to create and track operational tasks.

### User Stories

* As a user, I can see my tasks.
* As an authorized user, I can create and assign tasks.
* As a user, I can update task status.
* As an authorized user, I can use a Kanban board.
* As an AI/automation workflow, the system can create tasks after approval or configured trigger.

### Acceptance Criteria

Covered in Section 16.

---

# 24. First 30-Day Build Plan

## Week 1 — Foundation

### Goals

* Set up monolith backend structure.
* Set up frontend/admin app structure.
* Implement auth/session foundation.
* Implement organization/site/user base.

### Deliverables

* Auth login/logout/session persistence.
* Super Admin organization creation.
* First owner user creation.
* Default site creation.
* Basic audit log infrastructure.
* Basic permission system skeleton.

## Week 2 — Roles, Departments, Forms Foundation

### Goals

* Complete dynamic roles.
* Implement departments.
* Implement form builder MVP.

### Deliverables

* Custom roles.
* Action-level permission enforcement.
* Department create/edit/archive.
* Form draft/publish/version base.
* Form assignment model.
* Form submission model.

## Week 3 — SOP Handbook and Trainings Foundation

### Goals

* Build SOP Handbook core.
* Build trainings lifecycle.

### Deliverables

* SOP/policy/procedure/rule types.
* SOP versioning.
* SOP attachments.
* Training create/schedule/assign.
* Training materials.
* RSVP.
* Attendance.
* Optional quizzes.
* Training forum.

## Week 4 — AI Agents, Automations, Tasks, Integration Polish

### Goals

* Add AI-assisted workflows.
* Add selectable automations.
* Add task manager.
* Connect audit logs.

### Deliverables

* AI suggestion flow.
* AI approval flow.
* AI audit logging.
* AI data access setting.
* Department join → training automation.
* Role join → training automation.
* Form score below threshold → training automation.
* SOP updated → training automation.
* Basic task manager and Kanban board.
* End-to-end testing of main MVP flows.

---

# 25. Future Requirements Summary

These requirements must be considered during design but not implemented fully unless explicitly requested.

## 25.1 Compliance Tracker

* Multiple compliance standards per organization.
* Configurable compliance scoring.
* Timeline of compliance events.
* Compliance readiness dashboard.
* AI compliance gap detection.

## 25.2 Risk Management

* Risk register.
* Risk matrix.
* Likelihood × impact scoring.
* Mitigation actions.

## 25.3 CAPA

* Issue tracking.
* Root cause.
* Corrective action.
* Preventive action.
* Verification and closure.
* AI-suggested CAPA actions.

## 25.4 FMEA

* Failure modes.
* Effects.
* Causes.
* Severity.
* Occurrence.
* Detection.
* RPN.

## 25.5 Advanced Permissions

* Department-scoped roles.
* Roles limited to selected departments.
* Cross-department managers.
* Own-department-only access.

## 25.6 Advanced SOP Handbook

* Procedure flowchart builder.
* Dynamic RACI.
* Responsibility mapping.
* SOP impact analysis.

## 25.7 Advanced Training

* Certificates.
* QR attendance.
* Conductor attendance marking.
* Zoom/Google Meet integration.
* Training analytics.

## 25.8 Advanced Forms

* Conditional logic.
* Approval workflows.
* Derived form values from other forms.
* Automated form generation from compliance requirements.

---

# 26. Global Acceptance Rules

The following acceptance rules apply to the whole product.

## 26.1 Organization Isolation

**Given** any user performs any action
**When** the action reads or writes business data
**Then** the action must be scoped to the selected organization.

## 26.2 Permission Enforcement

**Given** any protected action
**When** a user attempts the action
**Then** the backend must verify permission before executing it.

## 26.3 Audit Logging

**Given** any important business state changes
**When** the change succeeds
**Then** an audit log entry should be created.

## 26.4 Version Safety

**Given** a published SOP or form exists
**When** changes are made
**Then** the system should create a new version instead of mutating historical records.

## 26.5 AI Approval

**Given** AI generates an action that would change official records
**When** the user has not approved it
**Then** the system must not perform the official change.

## 26.6 Archived Records

**Given** a department, SOP, form, or training is archived/deactivated
**When** a user tries to use it for new assignments
**Then** the system should block new use while preserving historical records.

---

# 27. Open Questions

These questions do not block MVP planning, but should be decided during implementation.

1. Which AI provider should be used first: OpenAI, Azure OpenAI, or another provider?
2. Should AI orchestration use LangGraph, LangChain, or custom service logic?
3. Should session persistence truly be indefinite, or should there be a long expiry for security?
4. Should email notifications be part of MVP or only in-app notifications?
5. Should file uploads be stored in S3-compatible storage, Azure Blob, or another provider?
6. What exact audit log retention policy is required?
7. Should Super Admin be able to impersonate client users for support, or should that be avoided?
8. Should task Kanban be organization-wide, department-specific, or user-specific in MVP?
9. Should training RSVP be mandatory or configurable per training?
10. Should form scoring be generic or quiz-specific in MVP?

---

# 28. Final MVP Definition

The MVP is successful if a small hospital can:

1. Be onboarded as an organization.
2. Add users, departments, and roles.
3. Create SOPs/policies/procedures/rules.
4. Use AI to generate and refine SOP/training/form suggestions.
5. Create and assign forms.
6. Submit forms and view submissions.
7. Create trainings with SOPs, curriculum, materials, forums, and optional quizzes.
8. Assign trainings manually or through basic automations.
9. Track RSVP, attendance, missed trainings, and quiz results.
10. Create and track tasks.
11. View audit logs for important user, AI, and automation actions.
12. Maintain strict organization-level data isolation.

Quplex MVP should feel like a practical quality management assistant for small hospitals, not a bloated enterprise compliance suite.
