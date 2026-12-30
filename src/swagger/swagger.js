/* =========================================
   EHR SWAGGER - VS CODE SIDEBAR
========================================= */

(() => {
  'use strict';

  let sidebar;
  let navigation;
  let menuButton;

  let rebuildTimer;
  let lastSignature = '';

  /* =========================================
     CREATE SIDEBAR
  ========================================= */

  function createSidebar() {
    if (document.getElementById('ehr-sidebar')) {
      return;
    }

    // Hamburger button
    menuButton = document.createElement('button');
    menuButton.id = 'ehr-menu-btn';
    menuButton.type = 'button';
    menuButton.innerHTML = '&#9776;';
    menuButton.title = 'Toggle API navigation';
    menuButton.setAttribute('aria-label', 'Toggle API navigation');

    // Sidebar
    sidebar = document.createElement('aside');
    sidebar.id = 'ehr-sidebar';

    // Header
    const header = document.createElement('div');
    header.className = 'ehr-sidebar-header';

    const title = document.createElement('h2');
    title.className = 'ehr-sidebar-title';
    title.textContent = 'EHR API Explorer';

    header.appendChild(title);

    // Navigation
    navigation = document.createElement('nav');
    navigation.id = 'ehr-navigation';

    sidebar.appendChild(header);
    sidebar.appendChild(navigation);

    document.body.appendChild(sidebar);
    document.body.appendChild(menuButton);

    menuButton.addEventListener('click', toggleSidebar);

    openSidebar();
  }

  /* =========================================
     SIDEBAR OPEN / CLOSE
  ========================================= */

  function openSidebar() {
    sidebar.classList.remove('closed');

    document.body.classList.add('ehr-sidebar-open');
    document.body.classList.remove('ehr-sidebar-closed');
  }

  function closeSidebar() {
    sidebar.classList.add('closed');

    document.body.classList.remove('ehr-sidebar-open');
    document.body.classList.add('ehr-sidebar-closed');
  }

  function toggleSidebar() {
    if (sidebar.classList.contains('closed')) {
      openSidebar();
    } else {
      closeSidebar();
    }
  }

  /* =========================================
     EXPAND SWAGGER MODULES
  ========================================= */

  function collapseAllModules() {
    const sections = document.querySelectorAll(
      '#swagger-ui .opblock-tag-section',
    );

    sections.forEach((section) => {
      if (section.classList.contains('is-open')) {
        const tagButton = section.querySelector('button.opblock-tag');

        if (tagButton) {
          tagButton.click();
        }
      }
    });
  }

  function expandAllModules() {
    const sections = document.querySelectorAll(
      '#swagger-ui .opblock-tag-section',
    );

    sections.forEach((section) => {
      const tag = section.querySelector('h3.opblock-tag');

      if (!tag) return;

      const isOpen = tag.getAttribute('data-is-open') === 'true';

      if (!isOpen) {
        const expandButton = tag.querySelector('button.expand-operation');

        if (expandButton) {
          expandButton.click();
        }
      }
    });
  }

  /* =========================================
     HIGHLIGHT SELECTED API ON PAGE
  ========================================= */

  function highlightOperation(operation) {
    // Remove previous page highlight
    document
      .querySelectorAll('#swagger-ui .opblock.ehr-operation-selected')
      .forEach((item) => {
        item.classList.remove('ehr-operation-selected');
      });

    // Highlight current operation
    operation.classList.add('ehr-operation-selected');

    // Scroll selected API into view
    requestAnimationFrame(() => {
      operation.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    });
  }

  /* =========================================
     CREATE SIDEBAR MODULE
  ========================================= */

  function createModule(moduleName, section) {
    const module = document.createElement('div');
    module.className = 'ehr-module';

    // Module header
    const moduleHeader = document.createElement('button');
    moduleHeader.className = 'ehr-module-header';
    moduleHeader.type = 'button';

    const moduleTitle = document.createElement('span');
    moduleTitle.textContent = moduleName;

    const arrow = document.createElement('span');
    arrow.className = 'ehr-module-arrow';
    arrow.textContent = '▶';

    moduleHeader.appendChild(moduleTitle);
    moduleHeader.appendChild(arrow);

    // Endpoint list
    const endpointContainer = document.createElement('div');
    endpointContainer.className = 'ehr-endpoints';

    const operations = section.querySelectorAll('.opblock');

    if (operations.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'ehr-empty';
      empty.textContent = 'No endpoints available';

      endpointContainer.appendChild(empty);
    }

    operations.forEach((operation) => {
      const methodElement = operation.querySelector('.opblock-summary-method');

      const pathElement = operation.querySelector('.opblock-summary-path');

      const summaryElement = operation.querySelector('.opblock-summary');

      if (!methodElement || !pathElement || !summaryElement) {
        return;
      }

      const method = methodElement.textContent.trim().toLowerCase();
      const path = pathElement.textContent.trim();

      // Endpoint button
      const endpointButton = document.createElement('button');
      endpointButton.type = 'button';
      endpointButton.className = 'ehr-endpoint';

      // Method badge
      const methodBadge = document.createElement('span');
      methodBadge.className = `ehr-method ${method}`;
      methodBadge.textContent = method.toUpperCase();

      // Endpoint path
      const pathText = document.createElement('span');
      pathText.className = 'ehr-endpoint-path';
      pathText.textContent = path;

      endpointButton.appendChild(methodBadge);
      endpointButton.appendChild(pathText);

      // Endpoint click
      endpointButton.addEventListener('click', () => {
        // Remove previous sidebar selection
        document.querySelectorAll('.ehr-endpoint.active').forEach((item) => {
          item.classList.remove('active');
        });

        // Highlight selected sidebar endpoint
        endpointButton.classList.add('active');

        // Keep its module expanded
        module.classList.add('expanded');

        // Expand API operation if collapsed
        if (!operation.classList.contains('is-open')) {
          summaryElement.click();
        }

        // Highlight API operation on Swagger page
        highlightOperation(operation);
      });

      endpointContainer.appendChild(endpointButton);
    });

    // Expand / collapse module
    moduleHeader.addEventListener('click', () => {
      module.classList.toggle('expanded');
    });

    module.appendChild(moduleHeader);
    module.appendChild(endpointContainer);

    return module;
  }

  /* =========================================
     BUILD SIDEBAR NAVIGATION
  ========================================= */

  function buildNavigation() {
    if (!navigation) return;

    const sections = document.querySelectorAll(
      '#swagger-ui .opblock-tag-section',
    );

    const signature = Array.from(sections)
      .map((section) => {
        const tag = section.querySelector('h3.opblock-tag');

        if (!tag) return '';

        const name =
          tag.querySelector('a span')?.textContent.trim() ||
          tag.getAttribute('data-tag') ||
          tag.textContent.trim();

        const count = section.querySelectorAll('.opblock').length;

        return `${name}:${count}`;
      })
      .join('|');

    if (signature === lastSignature) return;

    lastSignature = signature;

    navigation.innerHTML = '';

    sections.forEach((section) => {
      const tag = section.querySelector('h3.opblock-tag');

      if (!tag) return;

      const moduleName =
        tag.querySelector('a span')?.textContent.trim() ||
        tag.getAttribute('data-tag') ||
        tag.textContent.trim();

      const module = createModule(moduleName, section);

      navigation.appendChild(module);
    });
  }

  /* =========================================
     INITIALIZE
  ========================================= */

  function initialize() {
    createSidebar();

    // Wait until Swagger has rendered its API tags.
    let attempts = 0;
    const maxAttempts = 20;

    const waitForSwagger = setInterval(() => {
      attempts++;

      const sections = document.querySelectorAll(
        '#swagger-ui .opblock-tag-section',
      );

      if (sections.length > 0) {
        clearInterval(waitForSwagger);

        // Step 1: Expand all tags temporarily.
        expandAllModules();

        // Step 2: Wait for Swagger to render all endpoints.
        setTimeout(() => {
          // Step 3: Build sidebar using all rendered endpoints.
          buildNavigation();

          // Step 4: Collapse Swagger tags again.
          collapseAllModules();
        }, 500);
      }

      if (attempts >= maxAttempts) {
        clearInterval(waitForSwagger);
        console.error('Swagger API sections were not rendered.');
      }
    }, 300);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize);
  } else {
    initialize();
  }
})();
