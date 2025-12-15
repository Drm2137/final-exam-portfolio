import PageCard from "../components/PageCard";

function About({ theme }) {
  return (
    <PageCard
      theme={theme}
      title="About This Project"
      subtitle="CSCI 6333 · Final Examination"
      centered
    >
      <div className="text-start mt-4">
        <p>
          This application is built as part of the
          <strong> CSCI 6333 Final Examination</strong> to evaluate proficiency
          in building scalable and interactive web applications using React.
        </p>

        <p>
          The project integrates multiple concepts covered throughout the
          course, combining them into a single cohesive portfolio-style
          application.
        </p>

        <hr />

        <h5 className="mt-4">Technologies Used</h5>
        <ul>
          <li><strong>React:</strong> Component-based UI development</li>
          <li><strong>React Router:</strong> Navigation and page routing</li>
          <li><strong>Redux:</strong> Global state management for the To-Do app</li>
          <li><strong>Axios:</strong> API requests and data fetching</li>
          <li><strong>Bootstrap:</strong> Responsive layout and styling</li>
        </ul>

        <hr />

        <h5 className="mt-4">Application Modules</h5>
        <ul>
          <li>
            <strong>Home:</strong> Overview of the application and implemented
            features.
          </li>
          <li>
            <strong>Redux:</strong> A To-Do application demonstrating global
            state management.
          </li>
          <li>
            <strong>CRUD:</strong> User management using REST APIs with Axios.
          </li>
          <li>
            <strong>Gallery:</strong> Image gallery with pagination and lazy
            loading using a public API.
          </li>
          <li>
            <strong>Contact:</strong> A validated contact form using controlled
            components.
          </li>
        </ul>

        <hr />

        <p className="mt-4">
          Overall, this project demonstrates the ability to design and implement
          a complete front-end solution while following modern development
          standards, emphasizing usability, maintainability, and performance.
        </p>
      </div>
    </PageCard>
  );
}

export default About;
