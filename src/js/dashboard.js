// Dashboard JS for interactivity
// Placeholder for future features 

document.addEventListener('DOMContentLoaded', function() {
  // Existing Sales menu toggle (if present)
  const salesParent = document.querySelector('.sidebar-sales-parent');
  const salesSubmenu = salesParent.querySelector('.sidebar-submenu');
  salesParent.style.cursor = 'pointer';
  salesParent.addEventListener('click', function(e) {
    // Prevent toggling when clicking submenu items
    if (e.target.classList.contains('submenu-block')) return;
    if (salesSubmenu.style.display === 'none' || salesSubmenu.style.display === '') {
      salesSubmenu.style.display = 'block';
    } else {
      salesSubmenu.style.display = 'none';
    }
  });

  // Fullscreen Sales Panel logic
  const salesPanel = document.getElementById('sales-fullscreen-panel');
  const closeSalesPanel = document.getElementById('close-sales-panel');

  if (salesParent && salesPanel && closeSalesPanel) {
    salesParent.addEventListener('click', function(e) {
      // Only open panel if not clicking a submenu item
      if (e.target.classList.contains('submenu-block')) return;
      salesPanel.style.display = 'flex';
    });
    closeSalesPanel.addEventListener('click', function() {
      salesPanel.style.display = 'none';
    });
    // Optional: Close panel when clicking outside content
    salesPanel.addEventListener('click', function(e) {
      if (e.target === salesPanel) {
        salesPanel.style.display = 'none';
      }
    });
  }

  // Show Clients & Prospects section
  const clientsSection = document.getElementById('clients-section');
  const salesPanelInMain = document.getElementById('sales-panel-in-main');
  const salesOptions = document.querySelectorAll('.sales-option-row');

  salesOptions.forEach(option => {
    option.addEventListener('click', function() {
      if (option.textContent.includes('Clients & Prospects')) {
        salesPanelInMain.style.display = 'none';
        // Hide all other main content sections except sidebar/header
        document.querySelectorAll('.main-content > section, .main-content > div').forEach(el => {
          if (el.id !== 'clients-section') el.style.display = 'none';
        });
        clientsSection.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (option.textContent.includes('Quotation & Estimates')) {
        salesPanelInMain.style.display = 'none';
        document.querySelectorAll('.main-content > section, .main-content > div').forEach(el => {
          if (el.id !== 'quotations-section') el.style.display = 'none';
        });
        const quotationsSection = document.getElementById('quotations-section');
        if (quotationsSection) quotationsSection.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (option.textContent.includes('Invoices')) {
        salesPanelInMain.style.display = 'none';
        document.querySelectorAll('.main-content > section, .main-content > div').forEach(el => {
          if (el.id !== 'invoices-section') el.style.display = 'none';
        });
        const invoicesSection = document.getElementById('invoices-section');
        if (invoicesSection) invoicesSection.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (option.textContent.includes('Payment Receipts')) {
        salesPanelInMain.style.display = 'none';
        document.querySelectorAll('.main-content > section, .main-content > div').forEach(el => {
          if (el.id !== 'payment-receipts-section') el.style.display = 'none';
        });
        const paymentReceiptsSection = document.getElementById('payment-receipts-section');
        if (paymentReceiptsSection) paymentReceiptsSection.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (option.textContent.includes('Sales Orders')) {
        salesPanelInMain.style.display = 'none';
        document.querySelectorAll('.main-content > section, .main-content > div').forEach(el => {
          if (el.id !== 'salesorder-create-section') el.style.display = 'none';
        });
        const salesOrderCreateSection = document.getElementById('salesorder-create-section');
        if (salesOrderCreateSection) salesOrderCreateSection.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
        document.querySelectorAll('.fullscreen-panel').forEach(panel => { panel.style.display = 'none'; });
      } else if (option.textContent.includes('Delivery Challans')) {
        salesPanelInMain.style.display = 'none';
        document.querySelectorAll('.main-content > section, .main-content > div').forEach(el => {
          if (el.id !== 'deliverychallan-create-section') el.style.display = 'none';
        });
        const deliveryChallanCreateSection = document.getElementById('deliverychallan-create-section');
        if (deliveryChallanCreateSection) deliveryChallanCreateSection.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
        document.querySelectorAll('.fullscreen-panel').forEach(panel => { panel.style.display = 'none'; });
      }
    });
  });

  // Purchases Panel logic (cloned from Sales)
  const purchasesParent = document.querySelector('.sidebar-purchases-parent');
  const purchasesPanel = document.getElementById('purchases-fullscreen-panel');
  const closePurchasesPanel = document.getElementById('close-purchases-panel');

  if (purchasesParent && purchasesPanel && closePurchasesPanel) {
    purchasesParent.addEventListener('click', function(e) {
      // Only open panel if not clicking a submenu item
      if (e.target.classList.contains('submenu-block')) return;
      purchasesPanel.style.display = 'flex';
    });
    closePurchasesPanel.addEventListener('click', function() {
      purchasesPanel.style.display = 'none';
    });
    // Optional: Close panel when clicking outside content
    purchasesPanel.addEventListener('click', function(e) {
      if (e.target === purchasesPanel) {
        purchasesPanel.style.display = 'none';
      }
    });
  }

  // Handle Purchases options (Vendors Leads, Vendors & Suppliers, Purchases and Expenses, Purchase Orders, Payout Receipts, Debit Notes)
  const vendorsLeadsSection = document.getElementById('vendors-leads-section');
  const vendorsSuppliersSection = document.getElementById('vendors-suppliers-section');
  const purchasesExpensesSection = document.getElementById('purchases-expenses-section');
  const purchaseOrdersSection = document.getElementById('purchase-orders-section');
  const payoutReceiptsSection = document.getElementById('payout-receipts-section');
  const debitNotesSection = document.getElementById('debit-notes-section');
  const purchasesPanelInMain = document.getElementById('purchases-panel-in-main');
  const purchasesFullscreenPanel = document.getElementById('purchases-fullscreen-panel');
  const purchasesOptions = document.querySelectorAll('.purchases-option-row');

  purchasesOptions.forEach(option => {
    option.addEventListener('click', function() {
      const optionText = option.textContent.trim();
      
      // Hide main dashboard content
      const welcomeSection = document.querySelector('.welcome-section');
      const dashboardWidgets = document.querySelector('.dashboard-widgets');
      const analyticsSection = document.querySelector('.analytics-section');
      const activitySection = document.querySelector('.activity-section');
      
      if (welcomeSection) welcomeSection.style.display = 'none';
      if (dashboardWidgets) dashboardWidgets.style.display = 'none';
      if (analyticsSection) analyticsSection.style.display = 'none';
      if (activitySection) activitySection.style.display = 'none';
      
      // Hide all sections first
      const allSections = document.querySelectorAll('[id$="-section"]');
      allSections.forEach(el => {
        el.style.display = 'none';
      });
      
      // Hide panels
      purchasesPanelInMain.style.display = 'none';
      purchasesFullscreenPanel.style.display = 'none';
      
      // Handle specific options
      if (optionText.includes('Vendors Leads')) {
        if (vendorsLeadsSection) {
          vendorsLeadsSection.style.display = 'block';
        }
      } else if (optionText.includes('Vendors & Suppliers')) {
        if (vendorsSuppliersSection) {
          vendorsSuppliersSection.style.display = 'block';
        }
      } else if (optionText.includes('Purchases and Expenses')) {
        if (purchasesExpensesSection) {
          purchasesExpensesSection.style.display = 'block';
        }
      } else if (optionText.includes('Purchase orders')) {
        if (purchaseOrdersSection) {
          purchaseOrdersSection.style.display = 'block';
        }
      } else if (optionText.includes('Payout Receipts')) {
        if (payoutReceiptsSection) {
          payoutReceiptsSection.style.display = 'block';
        }
      } else if (optionText.includes('Debit Notes')) {
        if (debitNotesSection) {
          debitNotesSection.style.display = 'block';
        }
      }
    });
  });

  // Dashboard Panel logic
  const dashboardParent = document.querySelector('.sidebar-dashboard-parent');
  const dashboardPanel = document.getElementById('dashboard-fullscreen-panel');
  const closeDashboardPanel = document.getElementById('close-dashboard-panel');

  if (dashboardParent && dashboardPanel && closeDashboardPanel) {
    dashboardParent.addEventListener('click', function(e) {
      if (e.target.classList.contains('submenu-block')) return;
      dashboardPanel.style.display = 'flex';
    });
    closeDashboardPanel.addEventListener('click', function() {
      dashboardPanel.style.display = 'none';
    });
    dashboardPanel.addEventListener('click', function(e) {
      if (e.target === dashboardPanel) {
        dashboardPanel.style.display = 'none';
      }
    });
  }

  // Sales CRM Panel logic
  const salescrmParent = document.querySelector('.sidebar-salescrm-parent');
  const salescrmPanel = document.getElementById('salescrm-fullscreen-panel');
  const closeSalescrmPanel = document.getElementById('close-salescrm-panel');

  if (salescrmParent && salescrmPanel && closeSalescrmPanel) {
    salescrmParent.addEventListener('click', function(e) {
      if (e.target.classList.contains('submenu-block')) return;
      salescrmPanel.style.display = 'flex';
    });
    closeSalescrmPanel.addEventListener('click', function() {
      salescrmPanel.style.display = 'none';
    });
    salescrmPanel.addEventListener('click', function(e) {
      if (e.target === salescrmPanel) {
        salescrmPanel.style.display = 'none';
      }
    });
  }

  // Workflows Panel logic
  const workflowsParent = document.querySelector('.sidebar-workflows-parent');
  const workflowsPanel = document.getElementById('workflows-fullscreen-panel');
  const closeWorkflowsPanel = document.getElementById('close-workflows-panel');

  if (workflowsParent && workflowsPanel && closeWorkflowsPanel) {
    workflowsParent.addEventListener('click', function(e) {
      if (e.target.classList.contains('submenu-block')) return;
      workflowsPanel.style.display = 'flex';
    });
    closeWorkflowsPanel.addEventListener('click', function() {
      workflowsPanel.style.display = 'none';
    });
    workflowsPanel.addEventListener('click', function(e) {
      if (e.target === workflowsPanel) {
        workflowsPanel.style.display = 'none';
      }
    });
  }

  // Bank & Payments Panel logic
  const bankpaymentsParent = document.querySelector('.sidebar-bankpayments-parent');
  const bankpaymentsPanel = document.getElementById('bankpayments-fullscreen-panel');
  const closeBankpaymentsPanel = document.getElementById('close-bankpayments-panel');

  if (bankpaymentsParent && bankpaymentsPanel && closeBankpaymentsPanel) {
    bankpaymentsParent.addEventListener('click', function(e) {
      if (e.target.classList.contains('submenu-block')) return;
      bankpaymentsPanel.style.display = 'flex';
    });
    closeBankpaymentsPanel.addEventListener('click', function() {
      bankpaymentsPanel.style.display = 'none';
    });
    bankpaymentsPanel.addEventListener('click', function(e) {
      if (e.target === bankpaymentsPanel) {
        bankpaymentsPanel.style.display = 'none';
      }
    });
  }

  // Profile Panel logic
  const profileParent = document.querySelector('.sidebar-profile-parent');
  const profilePanel = document.getElementById('profile-fullscreen-panel');
  const closeProfilePanel = document.getElementById('close-profile-panel');

  if (profileParent && profilePanel && closeProfilePanel) {
    profileParent.addEventListener('click', function(e) {
      if (e.target.classList.contains('submenu-block')) return;
      profilePanel.style.display = 'flex';
    });
    closeProfilePanel.addEventListener('click', function() {
      profilePanel.style.display = 'none';
    });
    profilePanel.addEventListener('click', function(e) {
      if (e.target === profilePanel) {
        profilePanel.style.display = 'none';
      }
    });
  }

  // Manage Team Panel logic
  const manageteamParent = document.querySelector('.sidebar-manageteam-parent');
  const manageteamPanel = document.getElementById('manageteam-fullscreen-panel');
  const closeManageteamPanel = document.getElementById('close-manageteam-panel');

  if (manageteamParent && manageteamPanel && closeManageteamPanel) {
    manageteamParent.addEventListener('click', function(e) {
      if (e.target.classList.contains('submenu-block')) return;
      manageteamPanel.style.display = 'flex';
    });
    closeManageteamPanel.addEventListener('click', function() {
      manageteamPanel.style.display = 'none';
    });
    manageteamPanel.addEventListener('click', function(e) {
      if (e.target === manageteamPanel) {
        manageteamPanel.style.display = 'none';
      }
    });
  }

  // Greetings Panel logic
  const greetingsParent = document.querySelector('.sidebar-greetings-parent');
  const greetingsPanel = document.getElementById('greetings-fullscreen-panel');
  const closeGreetingsPanel = document.getElementById('close-greetings-panel');

  if (greetingsParent && greetingsPanel && closeGreetingsPanel) {
    greetingsParent.addEventListener('click', function(e) {
      if (e.target.classList.contains('submenu-block')) return;
      greetingsPanel.style.display = 'flex';
    });
    closeGreetingsPanel.addEventListener('click', function() {
      greetingsPanel.style.display = 'none';
    });
    greetingsPanel.addEventListener('click', function(e) {
      if (e.target === greetingsPanel) {
        greetingsPanel.style.display = 'none';
      }
    });
  }

  // Business Settings Panel logic
  const businesssettingsParent = document.querySelector('.sidebar-businesssettings-parent');
  const businesssettingsPanel = document.getElementById('businesssettings-fullscreen-panel');
  const closeBusinesssettingsPanel = document.getElementById('close-businesssettings-panel');

  if (businesssettingsParent && businesssettingsPanel && closeBusinesssettingsPanel) {
    businesssettingsParent.addEventListener('click', function(e) {
      if (e.target.classList.contains('submenu-block')) return;
      businesssettingsPanel.style.display = 'flex';
    });
    closeBusinesssettingsPanel.addEventListener('click', function() {
      businesssettingsPanel.style.display = 'none';
    });
    businesssettingsPanel.addEventListener('click', function(e) {
      if (e.target === businesssettingsPanel) {
        businesssettingsPanel.style.display = 'none';
      }
    });
  }

  // AI Chatbot Panel logic
  const aichatbotParent = document.querySelector('.sidebar-aichatbot-parent');
  const aichatbotPanel = document.getElementById('aichatbot-fullscreen-panel');
  const closeAichatbotPanel = document.getElementById('close-aichatbot-panel');

  if (aichatbotParent && aichatbotPanel && closeAichatbotPanel) {
    aichatbotParent.addEventListener('click', function(e) {
      if (e.target.classList.contains('submenu-block')) return;
      aichatbotPanel.style.display = 'flex';
    });
    closeAichatbotPanel.addEventListener('click', function() {
      aichatbotPanel.style.display = 'none';
    });
    aichatbotPanel.addEventListener('click', function(e) {
      if (e.target === aichatbotPanel) {
        aichatbotPanel.style.display = 'none';
      }
    });
  }

  // Hide fullscreen panel when any option is clicked
  const allOptionRows = document.querySelectorAll('.sales-option-row, .purchases-option-row, .dashboard-option-row, .salescrm-option-row, .workflows-option-row, .bankpayments-option-row, .profile-option-row, .manageteam-option-row, .greetings-option-row, .businesssettings-option-row, .aichatbot-option-row');
  allOptionRows.forEach(optionRow => {
    optionRow.addEventListener('click', function() {
      // Find the closest fullscreen panel and hide it
      const panel = optionRow.closest('.fullscreen-panel');
      if (panel) panel.style.display = 'none';
    });
  });

  // Make 'Create First Quotation' button work from both fullscreen panel and main content
  document.addEventListener('click', function(e) {
    // Check for button in fullscreen panel or main content
    if (e.target.matches('button') && e.target.textContent.trim().includes('Create First Quotation')) {
      document.querySelectorAll('.main-content > section, .main-content > div').forEach(el => {
        if (el.id !== 'quotation-create-section') el.style.display = 'none';
      });
      const quotationCreateSection = document.getElementById('quotation-create-section');
      if (quotationCreateSection) quotationCreateSection.style.display = 'block';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      // Also close any fullscreen panel if open
      document.querySelectorAll('.fullscreen-panel').forEach(panel => { panel.style.display = 'none'; });
    }
    // Invoice creation logic
    if (e.target.matches('button') && e.target.textContent.trim().includes('Create First Invoice')) {
      document.querySelectorAll('.main-content > section, .main-content > div').forEach(el => {
        if (el.id !== 'invoice-create-section') el.style.display = 'none';
      });
      const invoiceCreateSection = document.getElementById('invoice-create-section');
      if (invoiceCreateSection) invoiceCreateSection.style.display = 'block';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      document.querySelectorAll('.fullscreen-panel').forEach(panel => { panel.style.display = 'none'; });
    }
    // Payment Receipt creation logic
    if (e.target.matches('button') && e.target.textContent.trim().includes('Create First Payment Receipt')) {
      document.querySelectorAll('.main-content > section, .main-content > div').forEach(el => {
        if (el.id !== 'payment-receipt-create-section') el.style.display = 'none';
      });
      const paymentReceiptCreateSection = document.getElementById('payment-receipt-create-section');
      if (paymentReceiptCreateSection) paymentReceiptCreateSection.style.display = 'block';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      document.querySelectorAll('.fullscreen-panel').forEach(panel => { panel.style.display = 'none'; });
    }
    // Back button in payment receipt create section
    if (e.target.classList.contains('back-btn')) {
      document.querySelectorAll('.main-content > section, .main-content > div').forEach(el => {
        if (el.id !== 'payment-receipts-section') el.style.display = 'none';
      });
      const paymentReceiptsSection = document.getElementById('payment-receipts-section');
      if (paymentReceiptsSection) paymentReceiptsSection.style.display = 'block';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  // Accordion logic for payment receipt steps
  let openAccordionStep = null;
  function setAccordionStep(step) {
    const steps = [1, 2, 3];
    steps.forEach(s => {
      const header = document.getElementById(`step${s}-header`);
      const content = document.getElementById(`step${s}-content`);
      const chevron = header.querySelector('i');
      if (s === step && openAccordionStep !== step) {
        content.style.display = 'block';
        chevron.classList.remove('fa-chevron-down');
        chevron.classList.add('fa-chevron-up');
        openAccordionStep = step;
      } else {
        content.style.display = 'none';
        chevron.classList.remove('fa-chevron-up');
        chevron.classList.add('fa-chevron-down');
        if (s === step && openAccordionStep === step) {
          openAccordionStep = null;
        }
      }
    });
  }
  document.getElementById('step1-header')?.addEventListener('click', () => setAccordionStep(1));
  document.getElementById('step2-header')?.addEventListener('click', () => setAccordionStep(2));
  document.getElementById('step3-header')?.addEventListener('click', () => setAccordionStep(3));

  // Sidebar expand/collapse logic
  const sidebarToggle = document.getElementById('sidebarToggle');
  const sidebar = document.querySelector('.sidebar');
  const dashboardContainer = document.querySelector('.dashboard-container');
  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener('click', function(e) {
      sidebar.classList.toggle('sidebar-collapsed');
      if (dashboardContainer) {
        dashboardContainer.classList.toggle('sidebar-collapsed');
      }
    });
  }

  // Payment Record Modal logic
  const addPaymentRecordBtn = document.getElementById('add-payment-record-btn');
  const paymentRecordModal = document.getElementById('payment-record-modal');
  const closePaymentRecordModal = document.getElementById('close-payment-record-modal');
  const cancelPaymentRecord = document.getElementById('cancel-payment-record');

  if (addPaymentRecordBtn && paymentRecordModal) {
    addPaymentRecordBtn.addEventListener('click', function() {
      paymentRecordModal.style.display = 'flex';
    });
  }
  if (closePaymentRecordModal && paymentRecordModal) {
    closePaymentRecordModal.addEventListener('click', function() {
      paymentRecordModal.style.display = 'none';
    });
  }
  if (cancelPaymentRecord && paymentRecordModal) {
    cancelPaymentRecord.addEventListener('click', function() {
      paymentRecordModal.style.display = 'none';
    });
  }

  // Payout Receipts functionality
  // Make 'Create First Payout Receipt' button work from both fullscreen panel and main content
  document.addEventListener('click', function(e) {
    if (e.target.matches('button') && e.target.textContent.trim().includes('Create First Payout Receipt')) {
      document.querySelectorAll('.main-content > section, .main-content > div').forEach(el => {
        if (el.id !== 'payout-receipts-section') el.style.display = 'none';
      });
      const payoutReceiptsSection = document.getElementById('payout-receipts-section');
      if (payoutReceiptsSection) payoutReceiptsSection.style.display = 'block';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      document.querySelectorAll('.fullscreen-panel').forEach(panel => { panel.style.display = 'none'; });
    }
    // Back button in payout receipt create section
    if (e.target.classList.contains('back-btn') && e.target.closest('#payout-receipts-section')) {
      document.querySelectorAll('.main-content > section, .main-content > div').forEach(el => {
        if (el.id !== 'payout-receipts-section') el.style.display = 'none';
      });
      const payoutReceiptsSection = document.getElementById('payout-receipts-section');
      if (payoutReceiptsSection) payoutReceiptsSection.style.display = 'block';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  // Accordion logic for payout receipt steps
  let openPayoutAccordionStep = null;
  function setPayoutAccordionStep(step) {
    const steps = [1, 2];
    steps.forEach(s => {
      const header = document.getElementById(`payout-step${s}-header`);
      const content = document.getElementById(`payout-step${s}-content`);
      const chevron = header.querySelector('i');
      if (s === step && openPayoutAccordionStep !== step) {
        content.style.display = 'block';
        chevron.classList.remove('fa-chevron-down');
        chevron.classList.add('fa-chevron-up');
        openPayoutAccordionStep = step;
      } else {
        content.style.display = 'none';
        chevron.classList.remove('fa-chevron-up');
        chevron.classList.add('fa-chevron-down');
        if (s === step && openPayoutAccordionStep === step) {
          openPayoutAccordionStep = null;
        }
      }
    });
  }
  document.getElementById('payout-step1-header')?.addEventListener('click', () => setPayoutAccordionStep(1));
  document.getElementById('payout-step2-header')?.addEventListener('click', () => setPayoutAccordionStep(2));

  // Payout Record Modal logic (similar to payment record modal)
  const addPayoutRecordBtn = document.getElementById('add-payout-record-btn');
  const payoutRecordModal = document.getElementById('payout-record-modal');
  const closePayoutRecordModal = document.getElementById('close-payout-record-modal');
  const cancelPayoutRecord = document.getElementById('cancel-payout-record');

  if (addPayoutRecordBtn && payoutRecordModal) {
    addPayoutRecordBtn.addEventListener('click', function() {
      payoutRecordModal.style.display = 'flex';
    });
  }
  if (closePayoutRecordModal && payoutRecordModal) {
    closePayoutRecordModal.addEventListener('click', function() {
      payoutRecordModal.style.display = 'none';
    });
  }
  if (cancelPayoutRecord && payoutRecordModal) {
    cancelPayoutRecord.addEventListener('click', function() {
      payoutRecordModal.style.display = 'none';
    });
  }

  // Show All Sales Pipelines section when All Pipelines is clicked in Sales CRM panel
  document.addEventListener('click', function(e) {
    if (e.target.classList.contains('salescrm-option-row') && e.target.textContent.includes('All Pipelines')) {
      document.querySelectorAll('.main-content > section, .main-content > div').forEach(el => {
        if (el.id !== 'sales-pipelines-section') el.style.display = 'none';
      });
      const salesPipelinesSection = document.getElementById('sales-pipelines-section');
      if (salesPipelinesSection) salesPipelinesSection.style.display = 'block';
      // Hide the Sales CRM fullscreen panel if open
      const salescrmPanel = document.getElementById('salescrm-fullscreen-panel');
      if (salescrmPanel) salescrmPanel.style.display = 'none';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  // Show Add New Lead section when + Add Lead is clicked in All Leads section
  const addLeadBtn = document.querySelector('#all-leads-section .btn.btn-primary');
  if (addLeadBtn) {
    addLeadBtn.addEventListener('click', function() {
      document.querySelectorAll('.main-content > section, .main-content > div').forEach(el => {
        if (el.id !== 'add-lead-section') el.style.display = 'none';
      });
      const addLeadSection = document.getElementById('add-lead-section');
      if (addLeadSection) addLeadSection.style.display = 'block';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
  // Back to pipelines from add lead
  document.addEventListener('click', function(e) {
    if (e.target.id === 'back-to-pipelines') {
      document.querySelectorAll('.main-content > section, .main-content > div').forEach(el => {
        if (el.id !== 'sales-pipelines-section') el.style.display = 'none';
      });
      const salesPipelinesSection = document.getElementById('sales-pipelines-section');
      if (salesPipelinesSection) salesPipelinesSection.style.display = 'block';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  // Show Edit Pipeline modal when Edit Pipeline button is clicked
  document.addEventListener('click', function(e) {
    if (e.target.matches('button') && e.target.textContent.trim() === 'Edit Pipeline') {
      const modal = document.getElementById('edit-pipeline-modal');
      if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
      }
    }
    // Hide Edit Pipeline modal on close/cancel
    if (e.target.id === 'close-edit-pipeline-modal' || e.target.id === 'cancel-edit-pipeline') {
      const modal = document.getElementById('edit-pipeline-modal');
      if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
      }
    }
    // Hide modal if clicking outside modal-content
    if (e.target.id === 'edit-pipeline-modal') {
      e.target.style.display = 'none';
      document.body.style.overflow = '';
    }
  });

  // Show Forms section when Forms tab/button is clicked
  document.addEventListener('click', function(e) {
    if ((e.target.matches('button') || e.target.matches('.forms-tab')) && e.target.textContent.trim().toLowerCase() === 'forms') {
      document.querySelectorAll('.main-content > section, .main-content > div').forEach(el => {
        if (el.id !== 'forms-section') el.style.display = 'none';
      });
      const formsSection = document.getElementById('forms-section');
      if (formsSection) formsSection.style.display = 'block';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  // Show Forms section when Forms is clicked in Sales CRM panel
  document.addEventListener('click', function(e) {
    if (e.target.classList.contains('salescrm-option-row') && e.target.textContent.trim().toLowerCase().startsWith('forms')) {
      document.querySelectorAll('.main-content > section, .main-content > div').forEach(el => {
        if (el.id !== 'forms-section') el.style.display = 'none';
      });
      const formsSection = document.getElementById('forms-section');
      if (formsSection) formsSection.style.display = 'block';
      // Hide the Sales CRM fullscreen panel if open
      const salescrmPanel = document.getElementById('salescrm-fullscreen-panel');
      if (salescrmPanel) salescrmPanel.style.display = 'none';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  // Add logic for Sales CRM options
  const salescrmOptions = document.querySelectorAll('.salescrm-option-row');
  salescrmOptions.forEach(option => {
    option.addEventListener('click', function() {
      if (option.textContent.includes('All Leads')) {
        // Hide all main content sections
        document.querySelectorAll('.main-content > section, .main-content > div').forEach(el => {
          if (el.id !== 'all-leads-section') el.style.display = 'none';
        });
        // Show the All Leads section
        const allLeadsSection = document.getElementById('all-leads-section');
        if (allLeadsSection) allLeadsSection.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });

  // Add logic for All Leads status tabs
  document.querySelectorAll('#all-leads-section .leads-status-tab').forEach(tab => {
    tab.addEventListener('click', function() {
      document.querySelectorAll('#all-leads-section .leads-status-tab').forEach(t => {
        t.style.color = '#888';
        t.style.borderBottom = 'none';
      });
      tab.style.color = '#7c3aed';
      tab.style.borderBottom = '2.5px solid #7c3aed';
      // No content change, just update active tab
    });
  });

  // Add logic for Workflows options
  const workflowsOptions = document.querySelectorAll('.workflows-option-row');
  workflowsOptions.forEach(option => {
    option.addEventListener('click', function() {
      if (option.textContent.includes('All Workflows')) {
        document.querySelectorAll('.main-content > section, .main-content > div').forEach(el => {
          if (el.id !== 'workflows-section') el.style.display = 'none';
        });
        const workflowsSection = document.getElementById('workflows-section');
        if (workflowsSection) workflowsSection.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (option.textContent.includes('Expenditure Workflows')) {
        document.querySelectorAll('.main-content > section, .main-content > div').forEach(el => {
          if (el.id !== 'expenditure-workflows-section') el.style.display = 'none';
        });
        const expSection = document.getElementById('expenditure-workflows-section');
        if (expSection) expSection.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (option.textContent.includes('Invoice Workflows')) {
        document.querySelectorAll('.main-content > section, .main-content > div').forEach(el => {
          if (el.id !== 'invoice-workflows-section') el.style.display = 'none';
        });
        const invSection = document.getElementById('invoice-workflows-section');
        if (invSection) invSection.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (option.textContent.includes('Quotation Workflows')) {
        document.querySelectorAll('.main-content > section, .main-content > div').forEach(el => {
          if (el.id !== 'quotation-workflows-section') el.style.display = 'none';
        });
        const quoSection = document.getElementById('quotation-workflows-section');
        if (quoSection) quoSection.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });

  // Show Create Workflow section when + Create New is clicked in any workflow section
  document.querySelectorAll('#expenditure-workflows-section .btn.btn-primary, #invoice-workflows-section .btn.btn-primary, #quotation-workflows-section .btn.btn-primary').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.main-content > section, .main-content > div').forEach(el => {
        if (el.id !== 'create-workflow-section') el.style.display = 'none';
      });
      const createWorkflowSection = document.getElementById('create-workflow-section');
      if (createWorkflowSection) createWorkflowSection.style.display = 'block';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // Show Create Workflow section when + Create New is clicked in Workflows section
  const createWorkflowBtn = document.querySelector('#workflows-section .btn.btn-primary');
  if (createWorkflowBtn) {
    createWorkflowBtn.addEventListener('click', function() {
      document.querySelectorAll('.main-content > section, .main-content > div').forEach(el => {
        if (el.id !== 'create-workflow-section') el.style.display = 'none';
      });
      const createWorkflowSection = document.getElementById('create-workflow-section');
      if (createWorkflowSection) createWorkflowSection.style.display = 'block';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --- Customer Management Logic ---
  // Update the customer structure to include a 'history' property
  let customers = [
    {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+1 234 567 890',
      company: 'Acme Corp',
      status: 'Active',
      notes: 'VIP customer',
      history: [
        { type: 'call', date: '2024-06-01', details: 'Intro call with agent' },
        { type: 'email', date: '2024-06-02', details: 'Welcome email sent' },
        { type: 'whatsapp', date: '2024-06-03', details: 'Product info shared' },
        { type: 'meeting', date: '2024-06-05', details: 'Demo scheduled' },
        { type: 'deal', date: '2024-06-10', details: 'CRM Suite (Closed)' },
        { type: 'purchase', date: '2024-06-12', details: 'Ailexity Pro (Purchased)' }
      ]
    }
  ];

  const customerTableBody = document.getElementById('customer-table-body');
  const addCustomerBtn = document.getElementById('add-customer-btn');
  const customerModal = document.getElementById('customer-modal');
  const closeCustomerModal = document.getElementById('close-customer-modal');
  const customerForm = document.getElementById('customer-form');
  const customerModalTitle = document.getElementById('customer-modal-title');
  const saveCustomerBtn = document.getElementById('save-customer-btn');

  let editIndex = null;

  function renderCustomers() {
    customerTableBody.innerHTML = '';
    customers.forEach((customer, idx) => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${customer.name}</td>
        <td>${customer.email}</td>
        <td>${customer.phone}</td>
        <td>${customer.company || ''}</td>
        <td>${customer.status || ''}</td>
        <td>${customer.notes || ''}</td>
        <td style="text-align:center;">
          <button class="view-history-btn" data-idx="${idx}" title="View"><i class="fas fa-eye"></i></button>
          <button class="edit-customer-btn" data-idx="${idx}" title="Edit"><i class="fas fa-pen"></i></button>
          <button class="delete-customer-btn" data-idx="${idx}" title="Delete"><i class="fas fa-trash"></i></button>
        </td>
      `;
      customerTableBody.appendChild(row);
    });
  }

  function openCustomerModal(mode, idx = null) {
    customerModal.style.display = 'flex';
    customerModal.classList.add('show');
    customerForm.reset();
    if (mode === 'add') {
      customerModalTitle.textContent = 'Add Customer';
      editIndex = null;
    } else if (mode === 'edit') {
      customerModalTitle.textContent = 'Edit Customer';
      editIndex = idx;
      const c = customers[idx];
      customerForm.name.value = c.name;
      customerForm.email.value = c.email;
      customerForm.phone.value = c.phone;
      customerForm.company.value = c.company;
      customerForm.status.value = c.status;
      customerForm.notes.value = c.notes;
    }
  }

  function closeModal() {
    customerModal.style.display = 'none';
    customerModal.classList.remove('show');
  }

  addCustomerBtn.addEventListener('click', () => openCustomerModal('add'));
  closeCustomerModal.addEventListener('click', closeModal);
  window.addEventListener('click', (e) => {
    if (e.target === customerModal) closeModal();
  });

  customerForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const newCustomer = {
      name: customerForm.name.value,
      email: customerForm.email.value,
      phone: customerForm.phone.value,
      company: customerForm.company.value,
      status: customerForm.status.value,
      notes: customerForm.notes.value
    };
    if (editIndex === null) {
      customers.push(newCustomer);
    } else {
      customers[editIndex] = newCustomer;
    }
    renderCustomers();
    closeModal();
  });

  // --- Customer View Modal Logic ---
  const customerViewModal = document.getElementById('customer-view-modal');
  const closeCustomerViewModal = document.getElementById('close-customer-view-modal');
  const viewBasicInfo = document.getElementById('view-basic-info');
  const viewCommLog = document.getElementById('view-comm-log');
  const viewSalesHistory = document.getElementById('view-sales-history');
  const viewFollowupNotes = document.getElementById('view-followup-notes');
  const viewAttachedFiles = document.getElementById('view-attached-files');
  const viewAssignedUser = document.getElementById('view-assigned-user');

  function openCustomerViewModal(idx) {
    lastViewedCustomerIdx = idx;
    const c = customers[idx];
    // Basic Info as grid
    viewBasicInfoGrid.innerHTML = `
      <div class="info-label">Name:</div><div class="info-value">${c.name}</div>
      <div class="info-label">Email:</div><div class="info-value">${c.email}</div>
      <div class="info-label">Phone:</div><div class="info-value">${c.phone}</div>
      <div class="info-label">Status:</div><div class="info-value">${c.status}</div>
    `;
    // Communication Log (from history)
    if (c.history && c.history.length) {
      viewCommLog.innerHTML = c.history
        .filter(h => ['call','email','whatsapp','meeting'].includes(h.type))
        .map(h => `<li>${h.type.charAt(0).toUpperCase() + h.type.slice(1)}: ${h.date} - ${h.details}</li>`)
        .join('') || '<li>No communication history.</li>';
      viewSalesHistory.innerHTML = c.history
        .filter(h => ['deal','purchase'].includes(h.type))
        .map(h => `<li>${h.type === 'deal' ? 'Deal' : 'Product'}: ${h.date} - ${h.details}</li>`)
        .join('') || '<li>No sales history.</li>';
    } else {
      viewCommLog.innerHTML = '<li>No communication history.</li>';
      viewSalesHistory.innerHTML = '<li>No sales history.</li>';
    }
    // Follow-Up Notes (sample static for now)
    viewFollowupNotes.innerHTML = `
      <li>Reminder: Call on 2024-06-10</li>
      <li>Pending: Send contract</li>
    `;
    // Attached Files (sample static for now)
    viewAttachedFiles.innerHTML = `
      <li><a href="#" target="_blank">Proposal.pdf</a></li>
      <li><a href="#" target="_blank">Invoice_123.pdf</a></li>
    `;
    // Assigned User/Agent (sample static for now)
    viewAssignedUser.innerHTML = `
      <li>Admin User</li>
    `;
    customerViewModal.style.display = 'flex';
    customerViewModal.classList.add('show');
  }
  // update reference for new grid
  const viewBasicInfoGrid = document.getElementById('view-basic-info-grid');

  closeCustomerViewModal.addEventListener('click', function() {
    customerViewModal.style.display = 'none';
    customerViewModal.classList.remove('show');
  });
  window.addEventListener('click', function(e) {
    if (e.target === customerViewModal) {
      customerViewModal.style.display = 'none';
      customerViewModal.classList.remove('show');
    }
  });

  // Update view-history-btn click logic
  customerTableBody.addEventListener('click', function(e) {
    let btn = e.target;
    if (!btn.classList.contains('view-history-btn')) {
      btn = btn.closest('.view-history-btn');
    }
    const idx = btn ? btn.getAttribute('data-idx') : null;

    if (btn && btn.classList.contains('view-history-btn')) {
      openCustomerViewModal(idx);
    } else if (e.target.classList.contains('edit-customer-btn')) {
      openCustomerModal('edit', e.target.getAttribute('data-idx'));
    } else if (e.target.classList.contains('delete-customer-btn')) {
      if (confirm('Are you sure you want to delete this customer?')) {
        customers.splice(e.target.getAttribute('data-idx'), 1);
        renderCustomers();
      }
    }
  });

  // Initial render
  renderCustomers();

  // Customer Management Sidebar Navigation
  const customerManagementParent = document.querySelector('.sidebar-customermanagement-parent');
  const customerManagementSection = document.getElementById('customer-management-section');
  if (customerManagementParent && customerManagementSection) {
    customerManagementParent.addEventListener('click', function() {
      // Hide all other main content sections except sidebar/header
      document.querySelectorAll('.main-content > section, .main-content > div').forEach(el => {
        if (el.id !== 'customer-management-section') el.style.display = 'none';
      });
      customerManagementSection.style.display = 'block';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}); 