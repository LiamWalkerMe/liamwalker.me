import Section from '../components/Section';

export default function NotFound() {
  return (
    <Section
      isCentered
      style={{ flex: 1, display: 'grid', alignContent: 'center' }}
    >
      <h1>404</h1>
      <p>Page not found.</p>
    </Section>
  );
}
