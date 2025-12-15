import PageCard from "../components/PageCard";

function Home({ theme }) {
  return (
    <PageCard
      theme={theme}
      title="Final Examination Portfolio"
      subtitle="React · Router · Redux · APIs · Optimization"
      centered
    >
      <div className="text-start mt-4">
        <p>
          This portfolio application is developed as part of the
          <strong> CSCI 6333 – Final Examination</strong>. The objective of this
          project is to demonstrate practical understanding of modern front-end
          development concepts using <strong>React</strong>.
        </p>

        <p>
          The application is structured as a multi-page React application using
          <strong> React Router</strong> and includes real-world use cases such as
          global state management, API integration, pagination, lazy loading,
          and form validation.
        </p>

        <hr />

        <h5 className="mt-4">Key Features Implemented</h5>
        <ul>
          <li>
            <strong>Routing:</strong> Client-side routing using React Router to
            navigate between Home, About, Redux, CRUD, Gallery, and Contact pages.
          </li>
          <li>
            <strong>Global State Management:</strong> Redux is used to manage a
            To-Do application with task creation, completion, and deletion.
          </li>
          <li>
            <strong>CRUD Operations:</strong> Axios is used to perform Create,
            Read, and Delete operations using the JSONPlaceholder API.
          </li>
          <li>
            <strong>Photo Gallery:</strong> Images are fetched from the Picsum
            API with pagination and lazy loading.
          </li>
          <li>
            <strong>Form Handling:</strong> A contact form with controlled inputs
            and validation rules.
          </li>
          <li>
            <strong>Theme Toggle:</strong> Light and Dark mode support across the
            entire application.
          </li>
        </ul>

        <hr />

        <p className="mt-4">
          This project emphasizes clean UI design, modular component structure,
          and best practices in React development while closely following the
          course requirements and assignment guidelines.
        </p>
      </div>
    </PageCard>
  );
}

export default Home;
