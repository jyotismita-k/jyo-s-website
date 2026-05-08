export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} Jyotismita Khataniar. All rights reserved.</p>
        <p>
          <a href="mailto:jyotismita.khataniar@gmail.com">jyotismita.khataniar@gmail.com</a>
        </p>
      </div>
    </footer>
  );
}
