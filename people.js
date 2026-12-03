// EDIT YOUR PEOPLE HERE. All entries below are placeholders.
// Copy a person to add another. Copy a group to add a new section.
// Optional fields: affiliation, period, photo, website.
// Example photo: "assets/people/name.jpg". Omit it for the default portrait.
// Example website: "https://example.com/your-profile". Omit it for no link.

const peopleGroups = [
  {
    id: "project-members",
    title: "Project members",
    description: "The people currently working on CoreQCD.",
    people: [
      {
        name: "Project member name",
        role: "Project lead",
        affiliation: "Institution or research group",
        bio: "Add a short introduction, research interests, or responsibilities here."
      },
      {
        name: "Project member name",
        role: "Researcher",
        bio: "Add this person’s research interests and contribution to the project."
      }
    ]
  },
  {
    id: "previous-guests",
    title: "Previous guest researchers",
    description: "Researchers who have spent time with the project.",
    people: [
      {
        name: "Guest researcher name",
        role: "Visiting researcher",
        affiliation: "Home institution",
        period: "Visit dates",
        bio: "Describe the visit, collaboration, or research carried out together."
      }
    ]
  },
  {
    id: "collaborators",
    title: "Collaborators & other contributors",
    description: "Colleagues and others who contribute to the project.",
    people: [
      {
        name: "Contributor name",
        role: "Collaborator",
        bio: "Add a short description of this person’s connection to CoreQCD."
      }
    ]
  }
];
