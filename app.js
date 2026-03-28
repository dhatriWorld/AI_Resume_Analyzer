/* ============================================
   ResumeAI Pro — Application Logic
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // --- Initialize Classes ---
    const analyzer = new ResumeAnalyzer();
    const builder = new ResumeBuilder();
    let currentEnhancedData = null;
    let selectedFile = null;

    // --- DOM Elements ---
    const pages = document.querySelectorAll('.page');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Upload Elements
    const uploadZone = document.getElementById('upload-zone');
    const fileInput = document.getElementById('file-input');
    const filePreview = document.getElementById('file-preview');
    const fileName = document.getElementById('file-name');
    const fileSize = document.getElementById('file-size');
    const fileRemoveBtn = document.getElementById('file-remove');
    const analyzeBtn = document.getElementById('analyze-btn');

    // Navigation and Globals
    window.app = { showToast };

    // Set initial nav state
    document.getElementById('nav-analysis').classList.add('disabled');
    document.getElementById('nav-builder').classList.add('disabled');

    // --- Navigation Logic ---
    function navigateTo(pageId) {
        pages.forEach(p => p.classList.remove('active'));
        navLinks.forEach(l => l.classList.remove('active'));
        
        const targetPage = document.getElementById(pageId);
        if (targetPage) targetPage.classList.add('active');
        
        const targetLink = Array.from(navLinks).find(l => l.dataset.page === pageId.replace('page-', ''));
        if (targetLink) targetLink.classList.add('active');
        
        window.scrollTo(0, 0);
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            if (!link.classList.contains('disabled')) {
                navigateTo('page-' + link.dataset.page);
            }
        });
    });

    document.getElementById('nav-logo').addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo('page-upload');
    });

    document.getElementById('go-to-builder').addEventListener('click', () => {
        navigateTo('page-builder');
    });

    // --- Upload Logic ---
    uploadZone.addEventListener('click', () => fileInput.click());

    uploadZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadZone.classList.add('drag-over');
    });

    uploadZone.addEventListener('dragleave', () => {
        uploadZone.classList.remove('drag-over');
    });

    uploadZone.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadZone.classList.remove('drag-over');
        if (e.dataTransfer.files.length) {
            handleFileSelect(e.dataTransfer.files[0]);
        }
    });

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length) {
            handleFileSelect(e.target.files[0]);
        }
    });

    fileRemoveBtn.addEventListener('click', () => {
        selectedFile = null;
        fileInput.value = '';
        filePreview.classList.add('hidden');
    });

    analyzeBtn.addEventListener('click', () => {
        if (selectedFile) processFile(selectedFile);
    });

    function handleFileSelect(file) {
        const validTypes = ['application/pdf', 'text/plain', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
        if (!validTypes.includes(file.type) && !file.name.match(/\.(pdf|txt|doc|docx)$/)) {
            showToast('Unsupported file format. Please upload PDF or TXT.', 'error');
            return;
        }

        selectedFile = file;
        fileName.textContent = file.name;
        fileSize.textContent = (file.size / 1024).toFixed(1) + ' KB';
        filePreview.classList.remove('hidden');
    }

    // --- Toast Notifications ---
    function showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icons = {
            success: '✓', error: '!', info: 'i'
        };

        toast.innerHTML = `
            <div class="toast-icon">${icons[type]}</div>
            <div>${message}</div>
        `;
        
        container.appendChild(toast);
        setTimeout(() => {
            toast.style.animation = 'toastOut 0.3s ease forwards';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // --- File Processing ---
    async function processFile(file) {
        navigateTo('page-loading');
        
        try {
            // Setup loading steps animation (mock progress)
            let progress = 0;
            const progressBar = document.getElementById('loading-progress-bar');
            const statusText = document.getElementById('loading-status');
            const steps = document.querySelectorAll('.loading-step');
            
            const progressInterval = setInterval(() => {
                progress += 5;
                if (progress <= 95) progressBar.style.width = progress + '%';
            }, 100);

            // Step 1: Parse
            statusText.textContent = 'Extracting document text...';
            steps[0].classList.add('completed');
            steps[1].classList.add('active');
            let text = await extractText(file);
            
            // Step 2: AI Analysis
            statusText.textContent = 'Applying AI semantic analysis...';
            steps[1].classList.add('completed');
            steps[2].classList.add('active');
            const results = analyzer.analyze(text);
            currentEnhancedData = analyzer.generateEnhancedResume(analyzer.parsedData);
            
            // Step 3 & 4: Scoring and Suggestions
            setTimeout(() => {
                steps[2].classList.add('completed');
                steps[3].classList.add('active');
                statusText.textContent = 'Finalizing report and ATS score...';
            }, 600);

            // Simulate final processing time so animations show smoothly
            setTimeout(() => {
                clearInterval(progressInterval);
                progressBar.style.width = '100%';
                steps[3].classList.add('completed');
                
                // Populate UI
                populateAnalysisUI(results);

                // Ensure rawText is in enhanced data for original toggle
                if (currentEnhancedData && !currentEnhancedData.rawText) {
                    currentEnhancedData.rawText = text;
                }
                
                // Init preview (default Enhanced) and builder
                builder.renderPreview(currentEnhancedData, true);
                builder.renderBuilder(currentEnhancedData);

                // Set toggle button states
                document.getElementById('toggle-enhanced').classList.add('active');
                document.getElementById('toggle-original').classList.remove('active');

                // Enable Nav
                document.getElementById('nav-analysis').classList.remove('disabled');
                document.getElementById('nav-builder').classList.remove('disabled');
                
                setTimeout(() => navigateTo('page-analysis'), 400);
            }, 1500);

        } catch (error) {
            console.error(error);
            showToast('Failed to process file. Ensure it is a readable document.', 'error');
            navigateTo('page-upload');
        }
    }

    async function extractText(file) {
        if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
            return await extractPDFText(file);
        } else {
            return await file.text();
        }
    }

    async function extractPDFText(file) {
        const pdfjsLib = window['pdfjs-dist/build/pdf'] || window.pdfjsLib;
        if (!pdfjsLib) {
            showToast('PDF library not loaded.', 'error');
            throw new Error('PDF.js not found');
        }
        
        pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({data: arrayBuffer}).promise;
        let fullText = '';
        
        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const content = await page.getTextContent();
            const strings = content.items.map(item => item.str);
            fullText += strings.join(' ') + '\n';
        }
        return fullText;
    }

    // --- UI Population ---
    function animateNumber(elementId, targetValue) {
        const el = document.getElementById(elementId);
        let start = 0;
        const duration = 1000;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out quad
            const easeProgress = 1 - (1 - progress) * (1 - progress);
            const currentVal = Math.floor(easeProgress * targetValue);
            el.textContent = currentVal;

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = targetValue;
            }
        }
        requestAnimationFrame(update);
    }

    function populateAnalysisUI(results) {
        // Stats
        animateNumber('score-number', results.overallScore);
        
        const ring = document.getElementById('score-ring');
        ring.style.strokeDashoffset = 339.292 - (339.292 * results.overallScore / 100);

        document.getElementById('score-issues').textContent = `${results.totalIssues} Issues Found`;

        // Score Categories Sidebar
        const catContainer = document.getElementById('score-categories');
        const cats = [
            { id: 'content', title: 'CONTENT', score: results.content.score },
            { id: 'sections', title: 'SECTIONS', score: results.sections.score },
            { id: 'ats', title: 'ATS ESSENTIALS', score: results.atsEssentials.score },
            { id: 'tailoring', title: 'TAILORING', score: results.tailoring.score }
        ];

        catContainer.innerHTML = cats.map(c => {
            const statusClass = c.score >= 80 ? 'good' : c.score >= 60 ? 'warning' : 'bad';
            return `
                <div class="score-category">
                    <div class="category-left">
                        <div class="category-status ${statusClass}"></div>
                        <span class="category-name">${c.title}</span>
                    </div>
                    <div class="category-right">
                        <span class="category-score ${statusClass}">${c.score}%</span>
                        <svg class="category-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
                    </div>
                </div>
            `;
        }).join('');

        // Content Checklist
        document.getElementById('content-checklist').innerHTML = results.contentChecks.map(chk => `
            <div class="checklist-item">
                <div class="check-icon ${chk.status}">${chk.status === 'pass' ? '✓' : '!'}</div>
                <span class="check-label">${chk.label}</span>
                <span class="check-tag ${chk.tagClass}">${chk.tag}</span>
            </div>
        `).join('');

        // ATS Parse Rate
        document.getElementById('ats-progress-fill').style.width = results.parseRate + '%';
        document.getElementById('ats-progress-marker').style.left = results.parseRate + '%';
        document.getElementById('ats-parse-text').innerHTML = `We've parsed <strong>${results.parseRate}%</strong> of your resume successfully using an industry-leading ATS.`;

        // Job Roles
        document.getElementById('job-roles-grid').innerHTML = results.jobRoles.map(role => `
            <div class="job-role-card">
                <div class="job-role-match ${role.matchScore > 75 ? 'high' : role.matchScore > 50 ? 'medium' : 'low'}">${role.matchScore}% Match</div>
                <h3 class="job-role-title">${role.title}</h3>
                <p class="job-role-description">${role.description}</p>
                <div class="job-role-skills">
                    ${role.matchedSkills.slice(0, 4).map(s => `<span class="job-role-skill">${s}</span>`).join('')}
                    ${role.matchedSkills.length > 4 ? `<span class="job-role-skill">+${role.matchedSkills.length - 4}</span>` : ''}
                </div>
            </div>
        `).join('');

        // Improvements
        document.getElementById('improvements-list').innerHTML = results.improvements.map(imp => `
            <div class="improvement-card ${imp.priority}-priority">
                <div class="improvement-header">
                    <div class="improvement-title">${imp.title}</div>
                    <div class="improvement-priority ${imp.priority}">${imp.priority.toUpperCase()}</div>
                </div>
                <div class="improvement-description">${imp.description}</div>
                ${imp.example ? `<div class="improvement-example">${imp.example}</div>` : ''}
            </div>
        `).join('');
    }

    // --- Preview Toggles ---
    const toggleOriginal = document.getElementById('toggle-original');
    const toggleEnhanced = document.getElementById('toggle-enhanced');
    
    toggleOriginal.addEventListener('click', () => {
        toggleOriginal.classList.add('active');
        toggleEnhanced.classList.remove('active');
        builder.renderPreview(currentEnhancedData, false);
    });

    toggleEnhanced.addEventListener('click', () => {
        toggleEnhanced.classList.add('active');
        toggleOriginal.classList.remove('active');
        builder.renderPreview(currentEnhancedData, true);
    });

    // --- Builder Actions ---
    document.getElementById('download-pdf').addEventListener('click', () => {
        builder.downloadPDF();
        showToast('PDF Generation started', 'success');
    });

    document.getElementById('download-txt').addEventListener('click', () => {
        builder.downloadTXT(currentEnhancedData);
        showToast('TXT Downloaded', 'success');
    });

    document.getElementById('copy-resume').addEventListener('click', () => {
        builder.copyToClipboard(currentEnhancedData);
    });
});
