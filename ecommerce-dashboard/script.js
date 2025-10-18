// script.js

document.addEventListener('DOMContentLoaded', () => {
    console.log('E-commerce Dashboard Loaded');

    // Placeholder for dynamic data fetching and rendering
    // In a real application, you would fetch data from an API
    // and update the dashboard elements.

    // Example: Update overview card data (these are hardcoded in HTML for now)
    // const totalSalesElement = document.querySelector('.card:nth-child(1) p');
    // totalSalesElement.textContent = '$16,500.75'; // Example dynamic update

    // Placeholder for chart rendering (e.g., using a library like Chart.js or D3.js)
    // For this example, we'll just log a message.
    const salesChartDiv = document.getElementById('sales-chart');
    if (salesChartDiv) {
        salesChartDiv.innerHTML = '<p>Sales chart will be rendered here.</p>';
        // In a real app, you'd initialize a chart library here
        // Example: new Chart(ctx, config);
    }

    const topProductsChartDiv = document.getElementById('top-products-chart');
    if (topProductsChartDiv) {
        topProductsChartDiv.innerHTML = '<p>Top products chart will be rendered here.</p>';
    }

    // Example of handling navigation clicks (optional, could be handled by server-side routing or SPA framework)
    const navLinks = document.querySelectorAll('.dashboard-header nav ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            // event.preventDefault(); // Uncomment if you want to handle navigation client-side
            console.log(`Navigating to: ${event.target.textContent}`);
            // Here you would typically load different content into the main-content area
        });
    });

    const sidebarLinks = document.querySelectorAll('.sidebar ul li a');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            // event.preventDefault(); // Uncomment if you want to handle navigation client-side
            console.log(`Quick link clicked: ${event.target.textContent}`);
            // Here you would typically load different content or open modals
        });
    });

    // Basic responsiveness - could be done purely with CSS media queries as well
    const adjustLayout = () => {
        if (window.innerWidth < 768) {
            document.querySelector('.dashboard-container').style.gridTemplateColumns = '1fr';
            document.querySelector('.sidebar').style.gridRow = 'auto';
            document.querySelector('.main-content').style.gridColumn = '1 / -1';
        } else {
            document.querySelector('.dashboard-container').style.gridTemplateColumns = '220px 1fr';
            document.querySelector('.sidebar').style.gridRow = '2 / -1';
            document.querySelector('.main-content').style.gridColumn = '2 / -1';
        }
    };

    // Initial adjustment and on resize
    adjustLayout();
    window.addEventListener('resize', adjustLayout);

});
