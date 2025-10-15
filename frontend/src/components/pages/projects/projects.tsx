import Filters from "../../filters/filters";
import s from "./projects.module.css";

type CardProps = {
  image: string;
  title: string;
  altName?: string;
};

function ProjectCard({ image, title, altName = "Image" }: CardProps) {
  return (
    <div className={s.card}>
      <img src={image} alt={altName} />
      {title}
    </div>
  );
}

const ProjectsPage = () => {
  return (
    <div className={s.projectsPage}>
      <div className={s.filtersContainer}>
        <Filters />
      </div>
      <div className={s.content}>
        {Array.from({ length: 10 }).map((_, i) => (
          <ProjectCard key={i} image="/static/images/myPhoto.png" title={`Project ${i + 1}`} />
        ))}
      </div>
    </div>
  );
};
export default ProjectsPage;
