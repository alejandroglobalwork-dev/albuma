import { COPY } from '../../constants/copy';

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 py-6 text-center text-sm text-gray-400">
      {COPY.footer.copy}
    </footer>
  );
}
