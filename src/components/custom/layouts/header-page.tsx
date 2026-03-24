import { Helmet } from 'react-helmet-async';

export interface IHeaderPageProps {
  title?: string;
}

export default function HeaderPage({
  title = 'React Shadcn Template',
}: IHeaderPageProps) {
  return (
    <Helmet>
      <title>{title}</title>
    </Helmet>
  );
}
