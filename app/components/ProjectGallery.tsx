const projects = [
  'Architectural Shingle Transformation',
  'Charcoal Architectural Roofing',
  'Residential Roof Installation',
  'Roof Installation Detail',
  'Custom Roofing Project',
  'Specialty Roof Installation',
  'Residential Roofing',
  'Roof Replacement',
  'Architectural Roofing',
];

export default function ProjectGallery({ limit }: { limit?: number }) {
  return (
    <div className="gallery">
      {projects.slice(0, limit ?? projects.length).map((title, i) => (
        <figure className="photo" key={title}>
          <img src={`/projects/${i + 1}.jpg`} alt={title} loading="lazy" />
          <figcaption>{title}</figcaption>
        </figure>
      ))}
    </div>
  );
}
