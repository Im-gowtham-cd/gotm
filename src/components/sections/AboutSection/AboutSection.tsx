import AboutStyle from './AboutSection.module.css';

export default function AboutSection() {
  return (
    <section className={AboutStyle.AboutContainer}>
      <p>Hello</p>
      <p className={AboutStyle.Aboutext}>ABOUT ME</p>
    </section>
  );
}
