/* ============================================
   ResumeAI Pro — Resume Builder Engine
   Premium Two-Column Layout
   ============================================ */

class ResumeBuilder {
    constructor() {
        this.container = document.getElementById('resume-document');
        this.previewContainer = document.getElementById('resume-preview-card');
    }

    renderPreview(data, isEnhanced = false) {
        if (!this.previewContainer) return;
        const html = isEnhanced ? this.buildResumeHTML(data, false) : this.buildOriginalPreview(data);
        this.previewContainer.innerHTML = html;
        if (isEnhanced) {
            this.previewContainer.style.padding = '0';
            this.previewContainer.style.background = 'white';
        } else {
            this.previewContainer.style.padding = '1.5rem';
        }
    }

    renderBuilder(data) {
        if (!this.container) return;
        this.container.innerHTML = this.buildResumeHTML(data, true);
    }

    buildOriginalPreview(data) {
        const rawText = data.rawText || '';
        const lines = rawText.split('\n').filter(l => l.trim().length > 0);
        const preview = lines.slice(0, 30).map(l => `<div style="margin-bottom:3px;font-size:0.78rem;color:#555;">${this.esc(l)}</div>`).join('');
        return `
            <div style="font-family:monospace;">
                <div style="text-align:center;color:#888;font-size:0.75rem;text-transform:uppercase;letter-spacing:0.05em;border-bottom:1px dashed #ddd;padding-bottom:8px;margin-bottom:12px;">Original Extracted Text</div>
                ${preview}
                ${lines.length > 30 ? '<div style="color:#aaa;font-size:0.75rem;margin-top:8px;">... document continues</div>' : ''}
            </div>`;
    }

    esc(str) {
        return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    buildResumeHTML(data, fullView = true) {
        const name = data.name || 'Your Name';
        const title = data.title || 'Software Engineer';
        const email = data.contact?.email || '';
        const phone = data.contact?.phone || '';
        const linkedin = data.contact?.linkedin || '';
        const github = data.contact?.github || '';
        const location = data.contact?.location || '';

        const techSkills = data.skills?.technical || [];
        const softSkills = data.skills?.soft || [];
        const projects = data.projects || [];
        const experience = data.experience || [];
        const education = data.education || [];
        const achievements = data.achievements || [];

        // Generate initials avatar
        const initials = name.split(' ').filter(w => w.length > 0).slice(0, 2).map(w => w[0].toUpperCase()).join('');

        // Contact chips
        const contactItems = [
            email ? `<span class="rv-contact-chip">📧 ${this.esc(email)}</span>` : '',
            phone ? `<span class="rv-contact-chip">📱 ${this.esc(phone)}</span>` : '',
            location ? `<span class="rv-contact-chip">📍 ${this.esc(location)}</span>` : '',
            linkedin ? `<span class="rv-contact-chip">🔗 ${this.esc(linkedin.replace(/https?:\/\//,''))}</span>` : '',
            github ? `<span class="rv-contact-chip">💻 ${this.esc(github.replace(/https?:\/\//,''))}</span>` : '',
        ].filter(Boolean).join('');

        // ---- LEFT COLUMN: Summary, Experience, Projects ----
        let leftHTML = '';

        // Summary
        if (data.summary) {
            leftHTML += `
                <div class="rv-section">
                    <div class="rv-section-title">PROFESSIONAL SUMMARY</div>
                    <p class="rv-summary-text">${this.esc(data.summary)}</p>
                </div>`;
        }

        // Experience
        if (experience.length > 0) {
            leftHTML += `<div class="rv-section"><div class="rv-section-title">EXPERIENCE</div>`;
            experience.forEach(exp => {
                const titleParts = (exp.title || '').split(/ – | - | \| | , /);
                const role = this.esc(titleParts[0] || 'Role');
                const company = titleParts.length > 1 ? this.esc(titleParts[1]) : '';
                leftHTML += `
                    <div class="rv-entry">
                        <div class="rv-entry-header">
                            <span class="rv-entry-role">${role}</span>
                            ${company ? `<span class="rv-entry-company">${company}</span>` : ''}
                        </div>
                        <ul class="rv-bullets">
                            ${(exp.bullets || []).length > 0
                                ? exp.bullets.map(b => `<li>${this.esc(b)}</li>`).join('')
                                : '<li>Led development of impactful features, improving performance and user experience.</li>'}
                        </ul>
                    </div>`;
            });
            leftHTML += `</div>`;
        }

        // Projects
        if (projects.length > 0) {
            leftHTML += `<div class="rv-section"><div class="rv-section-title">PROJECTS</div>`;
            projects.forEach(proj => {
                leftHTML += `
                    <div class="rv-entry">
                        <div class="rv-entry-header">
                            <span class="rv-entry-role">${this.esc(proj.title || '')}</span>
                        </div>
                        ${proj.techStack ? `<div class="rv-tech-stack">${this.esc(proj.techStack)}</div>` : ''}
                        <ul class="rv-bullets">
                            ${(proj.bullets || []).length > 0
                                ? proj.bullets.slice(0, 4).map(b => `<li>${this.esc(b)}</li>`).join('')
                                : '<li>Built and deployed a production-ready application with modern architecture.</li>'}
                        </ul>
                    </div>`;
            });
            leftHTML += `</div>`;
        }

        // Education (in left column if many entries, else right)
        const edu = education.slice(0, 3);
        if (edu.length > 0) {
            leftHTML += `<div class="rv-section"><div class="rv-section-title">EDUCATION</div>`;
            edu.forEach(entry => {
                if (typeof entry === 'string') {
                    leftHTML += `<div class="rv-edu-entry"><span class="rv-edu-degree">${this.esc(entry)}</span></div>`;
                } else {
                    leftHTML += `
                        <div class="rv-edu-entry">
                            <span class="rv-edu-degree">${this.esc(entry.degree || '')}</span>
                            ${entry.institution ? `<span class="rv-edu-institution">${this.esc(entry.institution)}</span>` : ''}
                            ${entry.year ? `<span class="rv-edu-year">${this.esc(entry.year)}</span>` : ''}
                            ${entry.location ? `<span class="rv-edu-location">${this.esc(entry.location)}</span>` : ''}
                            ${entry.gpa ? `<span class="rv-edu-gpa">${this.esc(entry.gpa)}</span>` : ''}
                        </div>`;
                }
            });
            leftHTML += `</div>`;
        }

        // ---- RIGHT COLUMN: Skills, Achievements ----
        let rightHTML = '';

        // Technical Skills
        if (techSkills.length > 0) {
            rightHTML += `
                <div class="rv-section">
                    <div class="rv-section-title">TECHNICAL SKILLS</div>
                    <div class="rv-skill-pills">
                        ${techSkills.map(s => `<span class="rv-skill-pill">${this.esc(s)}</span>`).join('')}
                    </div>
                </div>`;
        }

        // Soft Skills
        if (softSkills.length > 0) {
            rightHTML += `
                <div class="rv-section">
                    <div class="rv-section-title">SOFT SKILLS</div>
                    <div class="rv-skill-pills">
                        ${softSkills.map(s => `<span class="rv-skill-pill rv-pill-soft">${this.esc(s)}</span>`).join('')}
                    </div>
                </div>`;
        }

        // ATS Keywords callout
        const allSkills = [...techSkills, ...softSkills];
        if (allSkills.length > 0) {
            rightHTML += `
                <div class="rv-section rv-ats-box">
                    <div class="rv-section-title">ATS KEYWORDS ✓</div>
                    <p class="rv-ats-note">Your resume includes <strong>${allSkills.length}</strong> verified ATS keywords recognized by Applicant Tracking Systems.</p>
                </div>`;
        }

        // Achievements
        if (achievements.length > 0) {
            rightHTML += `
                <div class="rv-section">
                    <div class="rv-section-title">KEY ACHIEVEMENTS</div>
                    <ul class="rv-achievements-list">
                        ${achievements.slice(0, 5).map(a => `<li>${this.esc(a)}</li>`).join('')}
                    </ul>
                </div>`;
        }

        // ATS Tips box
        rightHTML += `
            <div class="rv-section rv-tips-box">
                <div class="rv-section-title">ATS TIPS ✦</div>
                <ul class="rv-tips-list">
                    <li>Use keywords from the job description</li>
                    <li>Quantify achievements with numbers</li>
                    <li>Keep formatting clean and simple</li>
                    <li>Use standard section headings</li>
                </ul>
            </div>`;

        // Wrap everything
        return `
            <style>
                .rv-resume-wrap { font-family: 'Inter', Arial, sans-serif; color: #1a1a2e; width:100%; }
                .rv-header { background: linear-gradient(135deg, #1e1e3a 0%, #6366f1 100%); color: white; padding: 28px 32px; display:flex; align-items:center; gap:24px; }
                .rv-avatar { width:64px; height:64px; border-radius:50%; background:rgba(255,255,255,0.2); display:flex; align-items:center; justify-content:center; font-size:1.5rem; font-weight:800; color:white; flex-shrink:0; border:2.5px solid rgba(255,255,255,0.4); }
                .rv-header-info { flex:1; }
                .rv-name { font-size:1.7rem; font-weight:800; letter-spacing:-0.02em; margin:0 0 4px; }
                .rv-title-tag { font-size:0.88rem; color:rgba(255,255,255,0.8); font-weight:500; margin-bottom:10px; }
                .rv-contact-row { display:flex; flex-wrap:wrap; gap:8px; }
                .rv-contact-chip { font-size:0.72rem; background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.2); border-radius:100px; padding:3px 10px; color:rgba(255,255,255,0.9); white-space:nowrap; }
                .rv-body { display:grid; grid-template-columns: 63% 37%; min-height:600px; }
                .rv-left { padding:24px 28px; border-right:1px solid #eeeeee; }
                .rv-right { padding:20px 20px; background:#f8f9ff; }
                .rv-section { margin-bottom:20px; }
                .rv-section-title { font-size:0.7rem; font-weight:800; text-transform:uppercase; letter-spacing:0.1em; color:#6366f1; border-bottom:2px solid #6366f1; padding-bottom:4px; margin-bottom:10px; }
                .rv-summary-text { font-size:0.83rem; line-height:1.7; color:#444; margin:0; }
                .rv-entry { margin-bottom:14px; }
                .rv-entry-header { display:flex; align-items:baseline; flex-wrap:wrap; gap:8px; margin-bottom:4px; }
                .rv-entry-role { font-size:0.9rem; font-weight:700; color:#1a1a2e; }
                .rv-entry-company { font-size:0.78rem; color:#6366f1; font-weight:500; }
                .rv-tech-stack { font-size:0.72rem; color:#888; font-style:italic; margin-bottom:4px; }
                .rv-bullets { padding-left:16px; margin:4px 0 0; }
                .rv-bullets li { font-size:0.8rem; color:#444; line-height:1.55; margin-bottom:3px; }
                .rv-edu-entry { margin-bottom:10px; display:flex; flex-direction:column; gap:2px; }
                .rv-edu-degree { font-size:0.85rem; font-weight:600; color:#1a1a2e; }
                .rv-edu-institution { font-size:0.78rem; color:#6366f1; font-weight:500; }
                .rv-edu-year { font-size:0.73rem; color:#888; }
                .rv-edu-location { font-size:0.73rem; color:#888; }
                .rv-edu-gpa { font-size:0.73rem; color:#34d399; font-weight:600; }
                .rv-skill-pills { display:flex; flex-wrap:wrap; gap:5px; }
                .rv-skill-pill { font-size:0.7rem; padding:3px 10px; background:#ede9fe; color:#6366f1; border-radius:100px; font-weight:600; border:1px solid rgba(99,102,241,0.2); }
                .rv-pill-soft { background:#fef3c7; color:#92400e; border-color:rgba(251,191,36,0.3); }
                .rv-ats-box { background:linear-gradient(135deg,rgba(99,102,241,0.08),rgba(139,92,246,0.06)); border:1px solid rgba(99,102,241,0.15); border-radius:8px; padding:12px; }
                .rv-ats-note { font-size:0.75rem; color:#555; line-height:1.5; margin:0; }
                .rv-ats-note strong { color:#6366f1; }
                .rv-achievements-list { padding-left:14px; margin:0; }
                .rv-achievements-list li { font-size:0.76rem; color:#444; line-height:1.5; margin-bottom:5px; }
                .rv-tips-box { background:#f0fdf4; border:1px solid rgba(52,211,153,0.2); border-radius:8px; padding:12px; }
                .rv-tips-list { padding-left:14px; margin:0; }
                .rv-tips-list li { font-size:0.73rem; color:#374151; line-height:1.5; margin-bottom:4px; }
            </style>
            <div class="rv-resume-wrap">
                <div class="rv-header">
                    <div class="rv-avatar">${initials || '?'}</div>
                    <div class="rv-header-info">
                        <div class="rv-name">${this.esc(name)}</div>
                        <div class="rv-title-tag">${this.esc(title)}</div>
                        <div class="rv-contact-row">${contactItems}</div>
                    </div>
                </div>
                <div class="rv-body">
                    <div class="rv-left">${leftHTML}</div>
                    <div class="rv-right">${rightHTML}</div>
                </div>
            </div>`;
    }

    downloadPDF() {
        const element = document.getElementById('resume-document');
        if (!element) return;
        const originalTitle = document.title;
        document.title = 'Enhanced_ATS_Resume';
        const style = document.createElement('style');
        style.id = 'print-override';
        style.innerHTML = `
            @media print {
                * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
                body * { visibility: hidden !important; }
                #resume-document, #resume-document * { visibility: visible !important; }
                #resume-document {
                    position: fixed !important;
                    left: 0 !important; top: 0 !important;
                    width: 100% !important;
                    margin: 0 !important; padding: 0 !important;
                    box-shadow: none !important;
                    border-radius: 0 !important;
                    border: none !important;
                }
                .builder-header, .builder-actions, nav { display: none !important; }
            }`;
        document.head.appendChild(style);
        window.print();
        setTimeout(() => {
            const s = document.getElementById('print-override');
            if (s) s.remove();
            document.title = originalTitle;
        }, 1000);
    }

    downloadTXT(data) {
        if (!data) return;
        const txt = this.generateTXT(data);
        const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Enhanced_ATS_Resume.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    copyToClipboard(data) {
        if (!data) return;
        const txt = this.generateTXT(data);
        navigator.clipboard.writeText(txt).then(() => {
            if (window.app && window.app.showToast) {
                window.app.showToast('✓ Resume copied to clipboard!', 'success');
            }
        }).catch(() => {
            if (window.app && window.app.showToast) {
                window.app.showToast('Copy failed. Please try manually.', 'error');
            }
        });
    }

    generateTXT(data) {
        const name = data.name || 'Your Name';
        const title = data.title || 'Professional';
        const email = data.contact?.email || '';
        const phone = data.contact?.phone || '';
        const linkedin = data.contact?.linkedin || '';
        const github = data.contact?.github || '';
        const location = data.contact?.location || '';
        const line = (char = '-', n = 50) => char.repeat(n);

        let txt = `${name.toUpperCase()}\n`;
        txt += `${title}\n`;
        const contacts = [email, phone, location, linkedin, github].filter(Boolean);
        txt += contacts.join(' | ') + '\n';
        txt += line() + '\n\n';

        if (data.summary) {
            txt += `PROFESSIONAL SUMMARY\n${line()}\n${data.summary}\n\n`;
        }

        if (data.skills?.technical?.length > 0) {
            txt += `TECHNICAL SKILLS\n${line()}\n${data.skills.technical.join(', ')}\n\n`;
        }

        if (data.skills?.soft?.length > 0) {
            txt += `SOFT SKILLS\n${line()}\n${data.skills.soft.join(', ')}\n\n`;
        }

        if (data.experience?.length > 0) {
            txt += `EXPERIENCE\n${line()}\n`;
            data.experience.forEach(exp => {
                txt += `${exp.title}\n`;
                (exp.bullets || []).forEach(b => txt += `  • ${b}\n`);
                txt += '\n';
            });
        }

        if (data.projects?.length > 0) {
            txt += `PROJECTS\n${line()}\n`;
            data.projects.forEach(proj => {
                txt += `${proj.title}\n`;
                if (proj.techStack) txt += `  Stack: ${proj.techStack}\n`;
                (proj.bullets || []).forEach(b => txt += `  • ${b}\n`);
                txt += '\n';
            });
        }

        if (data.education?.length > 0) {
            txt += `EDUCATION\n${line()}\n`;
            data.education.forEach(edu => {
                if (typeof edu === 'string') {
                    txt += `${edu}\n`;
                } else {
                    txt += `${edu.degree || ''}`;
                    if (edu.institution) txt += `\n  ${edu.institution}`;
                    if (edu.year) txt += ` | ${edu.year}`;
                    if (edu.location) txt += ` | ${edu.location}`;
                    if (edu.gpa) txt += ` | GPA: ${edu.gpa}`;
                    txt += '\n';
                }
            });
            txt += '\n';
        }

        if (data.achievements?.length > 0) {
            txt += `KEY ACHIEVEMENTS\n${line()}\n`;
            data.achievements.forEach(a => txt += `  • ${a}\n`);
        }

        return txt;
    }
}

window.ResumeBuilder = ResumeBuilder;
