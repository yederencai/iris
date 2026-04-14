document.addEventListener('DOMContentLoaded', () => {
  const navItems = document.querySelectorAll('.nav-item');
  const sections = document.querySelectorAll('.page-section');

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      // Remove active class from all
      navItems.forEach(nav => nav.classList.remove('active'));
      sections.forEach(sec => sec.classList.remove('active'));

      // Add active class to clicked item and corresponding section
      item.classList.add('active');
      const targetId = item.getAttribute('data-target');
      document.getElementById(targetId).classList.add('active');

      // Scroll to top of main content smoothly
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  });

  // Toggle Works List Logic
  const toggleBtns = document.querySelectorAll('.toggle-works-btn');
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const worksList = e.target.previousElementSibling;
      if (worksList.classList.contains('expanded')) {
        worksList.classList.remove('expanded');
        e.target.textContent = '展开全部';
      } else {
        worksList.classList.add('expanded');
        e.target.textContent = '收起';
      }
    });
  });
});
