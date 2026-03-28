/* ============================================
   ResumeAI Pro — Resume Analyzer Engine
   ============================================ */

class ResumeAnalyzer {
    constructor() {
        this.resumeText = '';
        this.parsedData = {};
        this.analysisResults = {};

        // Common ATS keywords by category
        this.atsKeywords = {
            technical: [
                'python', 'java', 'javascript', 'typescript', 'c++', 'c#', 'ruby', 'swift', 'kotlin', 'go', 'rust',
                'react', 'angular', 'vue', 'node.js', 'express', 'django', 'flask', 'spring', 'laravel',
                'html', 'css', 'sql', 'nosql', 'mongodb', 'postgresql', 'mysql', 'redis', 'elasticsearch',
                'aws', 'azure', 'gcp', 'docker', 'kubernetes', 'terraform', 'jenkins', 'ci/cd',
                'git', 'github', 'gitlab', 'bitbucket', 'jira', 'agile', 'scrum',
                'rest', 'api', 'graphql', 'microservices', 'machine learning', 'deep learning',
                'data science', 'artificial intelligence', 'blockchain', 'cloud computing',
                'devops', 'linux', 'tensorflow', 'pytorch', 'pandas', 'numpy', 'tableau',
                'power bi', 'excel', 'figma', 'photoshop', 'illustrator', 'sketch',
                'firebase', 'supabase', 'vercel', 'netlify', 'heroku',
                'next.js', 'tailwind', 'bootstrap', 'sass', 'webpack', 'vite',
                'postman', 'swagger', 'jwt', 'oauth', 'security',
            ],
            softSkills: [
                'leadership', 'communication', 'teamwork', 'problem-solving', 'analytical',
                'creative', 'adaptable', 'organized', 'detail-oriented', 'motivated',
                'collaborative', 'strategic', 'innovative', 'proactive', 'critical thinking',
                'time management', 'project management', 'mentoring', 'presentation',
                'negotiation', 'decision-making', 'conflict resolution', 'customer service',
            ],
            actionVerbs: [
                'achieved', 'implemented', 'developed', 'designed', 'managed', 'led',
                'created', 'established', 'improved', 'increased', 'reduced', 'optimized',
                'launched', 'built', 'delivered', 'streamlined', 'spearheaded', 'orchestrated',
                'transformed', 'accelerated', 'mentored', 'pioneered', 'executed',
                'analyzed', 'coordinated', 'facilitated', 'generated', 'integrated',
                'maintained', 'negotiated', 'oversaw', 'presented', 'resolved',
                'supervised', 'trained', 'utilized', 'drove', 'engineered',
                'architected', 'automated', 'collaborated', 'consolidated', 'contributed',
            ],
            quantifiers: [
                '%', 'percent', 'increased', 'decreased', 'reduced', 'improved',
                'revenue', 'profit', 'growth', 'savings', 'efficiency',
                'million', 'billion', 'thousand', 'users', 'clients', 'customers',
                '$', '€', '£', 'roi', 'kpi',
            ]
        };

        // Section identifiers
        this.sectionKeywords = {
            contact: ['email', 'phone', 'address', 'linkedin', 'github', 'website', 'portfolio'],
            summary: ['summary', 'objective', 'profile', 'about', 'overview', 'professional summary'],
            experience: ['experience', 'work experience', 'employment', 'work history', 'professional experience', 'career'],
            education: ['education', 'academic', 'qualification', 'degree', 'university', 'college', 'school'],
            skills: ['skills', 'technical skills', 'core competencies', 'competencies', 'proficiencies', 'technologies', 'tools'],
            projects: ['projects', 'personal projects', 'portfolio', 'key projects'],
            certifications: ['certifications', 'certificates', 'licenses', 'credentials'],
            awards: ['awards', 'achievements', 'honors', 'recognition'],
            languages: ['languages', 'language proficiency'],
            interests: ['interests', 'hobbies', 'activities', 'extracurricular'],
            volunteer: ['volunteer', 'volunteering', 'community service'],
            publications: ['publications', 'research', 'papers'],
            references: ['references'],
        };

        // Job role definitions with required skills
        this.jobRoles = [
            {
                title: 'Software Engineer',
                keywords: ['software', 'developer', 'engineer', 'programming', 'coding', 'full-stack', 'backend', 'frontend', 'full stack'],
                skills: ['javascript', 'python', 'java', 'react', 'node.js', 'sql', 'git', 'api', 'agile', 'docker'],
                description: 'Design, develop, and maintain software applications and systems.'
            },
            {
                title: 'Frontend Developer',
                keywords: ['frontend', 'front-end', 'ui', 'ux', 'react', 'angular', 'vue', 'html', 'css', 'web developer'],
                skills: ['html', 'css', 'javascript', 'react', 'typescript', 'responsive design', 'figma', 'git', 'webpack', 'tailwind'],
                description: 'Build and optimize user interfaces and web experiences.'
            },
            {
                title: 'Backend Developer',
                keywords: ['backend', 'back-end', 'server', 'api', 'database', 'microservices'],
                skills: ['python', 'java', 'node.js', 'sql', 'mongodb', 'docker', 'aws', 'rest', 'api', 'redis'],
                description: 'Develop server-side logic, APIs, and database architectures.'
            },
            {
                title: 'Data Scientist',
                keywords: ['data science', 'machine learning', 'analytics', 'statistics', 'data analysis', 'ml'],
                skills: ['python', 'machine learning', 'sql', 'pandas', 'numpy', 'tensorflow', 'pytorch', 'tableau', 'statistics', 'r'],
                description: 'Extract insights from complex data using statistical and ML techniques.'
            },
            {
                title: 'AI/ML Engineer',
                keywords: ['artificial intelligence', 'machine learning', 'deep learning', 'neural network', 'nlp', 'computer vision', 'ai'],
                skills: ['python', 'tensorflow', 'pytorch', 'machine learning', 'deep learning', 'nlp', 'data science', 'aws', 'docker', 'kubernetes'],
                description: 'Build and deploy machine learning models and AI systems.'
            },
            {
                title: 'DevOps Engineer',
                keywords: ['devops', 'infrastructure', 'deployment', 'automation', 'ci/cd', 'cloud'],
                skills: ['docker', 'kubernetes', 'aws', 'terraform', 'jenkins', 'ci/cd', 'linux', 'git', 'python', 'monitoring'],
                description: 'Automate and optimize infrastructure, deployment, and operations.'
            },
            {
                title: 'Product Manager',
                keywords: ['product', 'roadmap', 'stakeholder', 'strategy', 'user research', 'product management'],
                skills: ['product management', 'agile', 'scrum', 'jira', 'analytics', 'strategy', 'leadership', 'communication', 'data analysis', 'a/b testing'],
                description: 'Define product vision, strategy, and roadmap to deliver customer value.'
            },
            {
                title: 'UX/UI Designer',
                keywords: ['design', 'ux', 'ui', 'user experience', 'user interface', 'wireframe', 'prototype'],
                skills: ['figma', 'sketch', 'photoshop', 'illustrator', 'wireframing', 'prototyping', 'user research', 'html', 'css', 'design systems'],
                description: 'Create intuitive and visually appealing digital experiences.'
            },
            {
                title: 'Data Analyst',
                keywords: ['data analyst', 'analytics', 'reporting', 'dashboards', 'business intelligence'],
                skills: ['sql', 'excel', 'python', 'tableau', 'power bi', 'statistics', 'data visualization', 'etl', 'r', 'analytics'],
                description: 'Analyze data to provide actionable business insights and reports.'
            },
            {
                title: 'Cloud Architect',
                keywords: ['cloud', 'architect', 'infrastructure', 'aws', 'azure', 'gcp'],
                skills: ['aws', 'azure', 'gcp', 'terraform', 'docker', 'kubernetes', 'networking', 'security', 'microservices', 'serverless'],
                description: 'Design and oversee cloud computing strategy and infrastructure.'
            },
            {
                title: 'Cybersecurity Analyst',
                keywords: ['security', 'cybersecurity', 'infosec', 'vulnerability', 'penetration testing', 'threat'],
                skills: ['security', 'linux', 'networking', 'python', 'firewall', 'siem', 'penetration testing', 'encryption', 'compliance', 'incident response'],
                description: 'Protect organizations from cyber threats and security vulnerabilities.'
            },
            {
                title: 'Mobile App Developer',
                keywords: ['mobile', 'android', 'ios', 'react native', 'flutter', 'swift', 'kotlin'],
                skills: ['react native', 'flutter', 'swift', 'kotlin', 'javascript', 'firebase', 'api', 'git', 'ui/ux', 'agile'],
                description: 'Build and maintain mobile applications for iOS and Android platforms.'
            },
            {
                title: 'Project Manager',
                keywords: ['project management', 'pmp', 'scrum master', 'coordinator', 'planning'],
                skills: ['project management', 'agile', 'scrum', 'jira', 'leadership', 'communication', 'risk management', 'budgeting', 'stakeholder management', 'ms project'],
                description: 'Plan, execute, and close projects while managing teams and resources.'
            },
            {
                title: 'Marketing Specialist',
                keywords: ['marketing', 'digital marketing', 'seo', 'content', 'social media', 'campaigns'],
                skills: ['seo', 'content marketing', 'social media', 'google analytics', 'email marketing', 'ppc', 'branding', 'copywriting', 'crm', 'a/b testing'],
                description: 'Plan and execute marketing strategies to drive brand awareness and growth.'
            },
            {
                title: 'Business Analyst',
                keywords: ['business analyst', 'requirements', 'process improvement', 'stakeholder'],
                skills: ['sql', 'excel', 'jira', 'agile', 'business analysis', 'data analysis', 'communication', 'documentation', 'visio', 'requirements gathering'],
                description: 'Bridge the gap between IT and business through data-driven analysis.'
            }
        ];
    }

    /**
     * Parse the resume text and extract structured data
     */
    parseResume(text) {
        this.resumeText = text;
        const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
        
        this.parsedData = {
            name: this.extractName(lines),
            title: this.extractTitle(lines),
            location: this.extractLocation(text),
            email: this.extractEmail(text),
            phone: this.extractPhone(text),
            linkedin: this.extractLinkedIn(text),
            github: this.extractGitHub(text),
            website: this.extractWebsite(text),
            sections: this.identifySections(lines),
            skills: this.extractSkills(text),
            wordCount: text.split(/\s+/).length,
            lineCount: lines.length,
            hasQuantifiedResults: this.checkQuantifiedResults(text),
            actionVerbsUsed: this.findActionVerbs(text),
            repeatedPhrases: this.findRepeatedPhrases(text),
            spellingIssues: this.checkSpellingPatterns(text),
            experienceEntries: this.extractExperienceEntries(lines),
            educationEntries: this.extractEducationEntries(lines),
            projectEntries: this.extractProjectEntries(lines),
            achievementEntries: this.extractAchievementEntries(lines),
            rawLines: lines,
        };

        return this.parsedData;
    }

    extractName(lines) {
        // Look through first 8 lines for the most name-like line
        // Names are typically ALL CAPS or Title Case, 2-4 words, no special chars
        for (let line of lines.slice(0, 8)) {
            const cleaned = line.replace(/[^a-zA-Z\s.]/g, '').trim();
            if (cleaned.length < 3 || cleaned.length > 60) continue;
            if (line.includes('@') || line.includes('http')) continue;
            if (line.match(/^[+\(]/) || line.match(/^\d/)) continue;
            if (line.toLowerCase().includes('engineer') || line.toLowerCase().includes('developer')) continue;
            if (line.toLowerCase().includes('aspiring') || line.toLowerCase().includes('manager')) continue;
            if (this.isSectionHeader(line)) continue;

            const wordCount = cleaned.split(/\s+/).filter(w => w.length > 0).length;
            if (wordCount >= 2 && wordCount <= 5) {
                // Prefer ALL CAPS names (common in resumes) or Title Case
                const isAllCaps = cleaned === cleaned.toUpperCase();
                const isTitleCase = cleaned.split(' ').every(w => w.length === 0 || w[0] === w[0].toUpperCase());
                if (isAllCaps || isTitleCase) {
                    return cleaned.replace(/\s+/g, ' ');
                }
            }
        }
        // Fallback: first short line with only letters/spaces
        for (let line of lines.slice(0, 5)) {
            const cleaned = line.replace(/[^a-zA-Z\s.]/g, '').trim();
            if (cleaned.length > 3 && cleaned.length < 50 &&
                !line.includes('@') && !line.match(/^\d/) && !line.match(/^[+\(]/)) {
                const words = cleaned.split(/\s+/).filter(w => w.length > 1);
                if (words.length >= 2) return cleaned;
            }
        }
        return 'Your Name';
    }

    extractTitle(lines) {
        // Title is typically the line right after the name
        // It often contains role keywords like Engineer, Developer, Manager, etc.
        const roleKeywords = ['engineer', 'developer', 'designer', 'analyst', 'manager',
            'scientist', 'architect', 'consultant', 'specialist', 'aspiring',
            'intern', 'lead', 'senior', 'junior', 'associate', 'student'];
        for (let line of lines.slice(0, 10)) {
            const lower = line.toLowerCase();
            if (roleKeywords.some(k => lower.includes(k)) &&
                line.length < 100 &&
                !line.includes('@') &&
                !line.match(/^\d/) &&
                !line.match(/^[+\(]/)) {
                return line.trim();
            }
        }
        return null;
    }

    extractLocation(text) {
        const match = text.match(/([A-Za-z\s]+,\s*[A-Za-z\s]+-?\d{0,6}(?:,\s*India)?)/i);
        return match ? match[0].trim() : null;
    }

    extractEmail(text) {
        const match = text.match(/[\w.+-]+@[\w-]+\.[\w.-]+/);
        return match ? match[0] : null;
    }

    extractPhone(text) {
        const match = text.match(/[\+]?[(]?[0-9]{1,4}[)]?[-\s\./0-9]{7,15}/);
        return match ? match[0].trim() : null;
    }

    extractLinkedIn(text) {
        const match = text.match(/linkedin\.com\/in\/[\w-]+/i);
        return match ? match[0] : null;
    }

    extractGitHub(text) {
        const match = text.match(/github\.com\/[\w-]+/i);
        return match ? match[0] : null;
    }

    extractWebsite(text) {
        const match = text.match(/https?:\/\/(?!.*linkedin|.*github)[\w.-]+\.[a-z]{2,}/i);
        return match ? match[0] : null;
    }

    isSectionHeader(line) {
        const lower = line.toLowerCase();
        for (const [, keywords] of Object.entries(this.sectionKeywords)) {
            if (keywords.some(k => lower === k || lower.startsWith(k + ':'))) {
                return true;
            }
        }
        return false;
    }

    identifySections(lines) {
        const found = {};
        const textLower = this.resumeText.toLowerCase();

        for (const [section, keywords] of Object.entries(this.sectionKeywords)) {
            found[section] = keywords.some(k => textLower.includes(k));
        }

        // Contact is almost always present if we found email or phone
        if (this.extractEmail(this.resumeText) || this.extractPhone(this.resumeText)) {
            found.contact = true;
        }

        return found;
    }

    extractSkills(text) {
        const textLower = text.toLowerCase();
        const found = [];

        for (const skill of this.atsKeywords.technical) {
            if (textLower.includes(skill.toLowerCase())) {
                found.push(skill);
            }
        }

        for (const skill of this.atsKeywords.softSkills) {
            if (textLower.includes(skill.toLowerCase())) {
                found.push(skill);
            }
        }

        return [...new Set(found)];
    }

    checkQuantifiedResults(text) {
        const patterns = [
            /\d+\s*%/g,
            /\$[\d,]+/g,
            /\d+[\s]*(users|clients|customers|employees|projects|teams|members)/gi,
            /increased\s+.*\d/gi,
            /decreased\s+.*\d/gi,
            /reduced\s+.*\d/gi,
            /improved\s+.*\d/gi,
            /\d+x\s/gi,
            /\d+\+?\s*(years|months)/gi,
        ];

        let count = 0;
        for (const pattern of patterns) {
            const matches = text.match(pattern);
            if (matches) count += matches.length;
        }
        return count;
    }

    findActionVerbs(text) {
        const textLower = text.toLowerCase();
        const found = [];
        for (const verb of this.atsKeywords.actionVerbs) {
            const regex = new RegExp('\\b' + verb + '\\b', 'gi');
            if (regex.test(textLower)) {
                found.push(verb);
            }
        }
        return found;
    }

    findRepeatedPhrases(text) {
        const words = text.toLowerCase().split(/\s+/);
        const frequency = {};
        const issues = [];

        // Check for repeated words (excluding common words)
        const commonWords = new Set(['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'is', 'was', 'are', 'were', 'been', 'be', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'shall', 'can', 'it', 'its', 'this', 'that', 'these', 'those', 'i', 'my', 'me', 'we', 'our', 'as', 'from', 'not', 'all', 'also']);

        for (const word of words) {
            if (word.length > 3 && !commonWords.has(word)) {
                frequency[word] = (frequency[word] || 0) + 1;
            }
        }

        for (const [word, count] of Object.entries(frequency)) {
            if (count > 5) {
                issues.push({ word, count });
            }
        }

        return issues.sort((a, b) => b.count - a.count).slice(0, 5);
    }

    checkSpellingPatterns(text) {
        // Common resume typos and issues
        const commonIssues = [
            { pattern: /\b(teh|hte)\b/gi, fix: 'the' },
            { pattern: /\b(recieve|reciept)\b/gi, fix: 'receive/receipt' },
            { pattern: /\b(occured|occurence)\b/gi, fix: 'occurred/occurrence' },
            { pattern: /\b(seperate|seperately)\b/gi, fix: 'separate/separately' },
            { pattern: /\b(responsibile|responsibilty)\b/gi, fix: 'responsible/responsibility' },
            { pattern: /\b(managment|manageing)\b/gi, fix: 'management/managing' },
            { pattern: /\b(achiev|acheiv)\b/gi, fix: 'achieve' },
            { pattern: /\b(enviroment)\b/gi, fix: 'environment' },
            { pattern: /\b(priviledge)\b/gi, fix: 'privilege' },
            { pattern: /\b(refered|refering)\b/gi, fix: 'referred/referring' },
            { pattern: /\bI\s+(is|are|was|were)\b/g, fix: 'grammar issue' },
            { pattern: /\s{2,}/g, fix: 'double spaces' },
        ];

        const issues = [];
        for (const issue of commonIssues) {
            const matches = text.match(issue.pattern);
            if (matches) {
                issues.push({ found: matches[0], suggestion: issue.fix });
            }
        }

        // Check for inconsistent tense usage
        const pastTense = (text.match(/\b\w+ed\b/gi) || []).length;
        const presentTense = (text.match(/\b(manage|develop|create|build|lead|design|implement)\b/gi) || []).length;
        
        if (pastTense > 3 && presentTense > 3) {
            issues.push({ found: 'Mixed tenses', suggestion: 'Use consistent past tense for previous roles, present for current' });
        }

        return issues;
    }

    extractExperienceEntries(lines) {
        const entries = [];
        let inExperience = false;
        let currentEntry = null;

        for (const line of lines) {
            const lower = line.toLowerCase();
            
            if (this.sectionKeywords.experience.some(k => lower.includes(k) && line.length < 40)) {
                inExperience = true;
                continue;
            }

            if (inExperience) {
                // Check if we hit a new section
                if (this.isSectionHeader(line) && !this.sectionKeywords.experience.some(k => lower.startsWith(k))) {
                    break;
                }

                // Try to detect an entry header (usually contains dates or title-like formatting)
                const hasDate = /\d{4}|present|current/i.test(line);
                const isTitle = line.length < 80 && !line.startsWith('•') && !line.startsWith('-') && !line.startsWith('*');

                if (hasDate || (isTitle && line.length > 5 && line.length < 70 && !line.startsWith('•'))) {
                    if (currentEntry) entries.push(currentEntry);
                    currentEntry = { title: line, bullets: [] };
                } else if (currentEntry && (line.startsWith('•') || line.startsWith('-') || line.startsWith('*') || line.startsWith('–'))) {
                    currentEntry.bullets.push(line.replace(/^[•\-*–]\s*/, ''));
                }
            }
        }
        if (currentEntry) entries.push(currentEntry);
        return entries;
    }

    extractEducationEntries(lines) {
        const entries = [];
        let inEducation = false;
        let currentEntry = null;

        const allSectionKws = Object.values(this.sectionKeywords).flat();

        for (const line of lines) {
            const lower = line.toLowerCase();

            if (this.sectionKeywords.education.some(k => lower.includes(k) && line.length < 40)) {
                inEducation = true;
                continue;
            }

            if (inEducation) {
                // Stop if we hit a new section header that isn't education
                const isNewSection = allSectionKws.some(k => lower.trim() === k || lower.trim().startsWith(k + ':') || lower.trim().startsWith(k + ' ')) &&
                    !this.sectionKeywords.education.some(k => lower.includes(k));
                if (isNewSection && line.length < 40) break;

                if (line.length > 3) {
                    // Detect new entry by degree keywords or year patterns
                    const hasDegree = /\b(b\.?e|b\.?tech|m\.?tech|b\.?sc|m\.?sc|b\.?a|m\.?a|phd|class|grade|cbse|icse|10th|12th|bachelor|master|diploma)\b/i.test(line);
                    const hasYear = /\b(19|20)\d{2}\b/.test(line);

                    if (hasDegree || hasYear || (!line.startsWith('•') && !line.startsWith('-') && line.length < 80)) {
                        if (currentEntry) entries.push(currentEntry);
                        currentEntry = { degree: line, institution: '', year: '', location: '', gpa: '' };
                    } else if (currentEntry) {
                        // Try to fill in details
                        if (hasYear && !currentEntry.year) currentEntry.year = line;
                        else if (!currentEntry.institution && line.length < 60) currentEntry.institution = line;
                        else if (!currentEntry.gpa && /gpa|cgpa|grade|marks|%/i.test(line)) currentEntry.gpa = line;
                        else if (!currentEntry.location && /bangalore|delhi|mumbai|hyderabad|pune|chennai|india/i.test(line)) currentEntry.location = line;
                    }
                }
            }
        }
        if (currentEntry) entries.push(currentEntry);
        return entries;
    }

    extractProjectEntries(lines) {
        const entries = [];
        let inProjects = false;
        let currentEntry = null;
        const projectKws = ['projects', 'personal projects', 'key projects', 'portfolio'];
        const allSectionKws = Object.values(this.sectionKeywords).flat();

        for (const line of lines) {
            const lower = line.toLowerCase().trim();

            if (projectKws.some(k => lower === k || lower.startsWith(k + ':') || lower.startsWith(k + ' '))) {
                inProjects = true;
                continue;
            }

            if (inProjects) {
                const isNewSection = allSectionKws.some(k => lower === k || lower.startsWith(k + ':') || lower.startsWith(k + ' ')) &&
                    !projectKws.some(k => lower.includes(k));
                if (isNewSection && line.length < 40) break;

                if (line.length < 3) continue;

                const isBullet = line.startsWith('•') || line.startsWith('-') || line.startsWith('*') || line.startsWith('–');
                const hasDate = /\d{2}\/\d{4}|\d{4}|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec/i.test(line);

                if (!isBullet && !hasDate && line.length > 3 && line.length < 80) {
                    // Looks like a project title
                    if (currentEntry) entries.push(currentEntry);
                    currentEntry = { title: line, techStack: '', description: '', bullets: [] };
                } else if (currentEntry && isBullet) {
                    currentEntry.bullets.push(line.replace(/^[•\-*–]\s*/, '').trim());
                } else if (currentEntry && hasDate) {
                    // date line, skip
                } else if (currentEntry && !isBullet && line.length > 10) {
                    // Could be tech stack description
                    if (!currentEntry.techStack && line.length < 100) {
                        currentEntry.techStack = line;
                    } else {
                        currentEntry.bullets.push(line.trim());
                    }
                }
            }
        }
        if (currentEntry) entries.push(currentEntry);
        return entries;
    }

    extractAchievementEntries(lines) {
        const entries = [];
        let inSection = false;
        const kws = ['achievements', 'awards', 'honors', 'key achievements', 'recognition', 'activities'];
        const allSectionKws = Object.values(this.sectionKeywords).flat();

        for (const line of lines) {
            const lower = line.toLowerCase().trim();
            if (kws.some(k => lower === k || lower.startsWith(k + ':') || lower.startsWith(k + ' '))) {
                inSection = true;
                continue;
            }
            if (inSection) {
                const isNewSection = allSectionKws.some(k => lower === k || lower.startsWith(k + ':')) &&
                    !kws.some(k => lower.includes(k));
                if (isNewSection && line.length < 40) break;
                if (line.length > 4) entries.push(line.replace(/^[•\-*–]\s*/, '').trim());
            }
        }
        return entries;
    }

    /**
     * Full analysis — returns comprehensive results
     */
    analyze(text) {
        const data = this.parseResume(text);
        
        // Content Score
        const contentScore = this.calculateContentScore(data);
        
        // Sections Score
        const sectionsScore = this.calculateSectionsScore(data);
        
        // ATS Essentials Score
        const atsEssentialsScore = this.calculateATSEssentialsScore(data);
        
        // Tailoring Score
        const tailoringScore = this.calculateTailoringScore(data);

        // Overall Score
        const overallScore = Math.round(
            contentScore.score * 0.35 +
            sectionsScore.score * 0.25 +
            atsEssentialsScore.score * 0.25 +
            tailoringScore.score * 0.15
        );

        // Count issues
        const totalIssues = contentScore.issues + sectionsScore.issues + atsEssentialsScore.issues + tailoringScore.issues;

        // ATS Parse Rate
        const parseRate = this.calculateParseRate(data);

        // Content checks
        const contentChecks = this.getContentChecks(data);

        // Job role recommendations
        const jobRoles = this.getJobRoleRecommendations(data);

        // Improvement suggestions
        const improvements = this.getImprovements(data, contentScore, sectionsScore, atsEssentialsScore);

        this.analysisResults = {
            overallScore,
            totalIssues,
            parseRate,
            content: contentScore,
            sections: sectionsScore,
            atsEssentials: atsEssentialsScore,
            tailoring: tailoringScore,
            contentChecks,
            jobRoles,
            improvements,
            parsedData: data,
        };

        return this.analysisResults;
    }

    calculateContentScore(data) {
        let score = 100;
        let issues = 0;

        // ATS Parse Rate check
        const hasProperFormat = data.email && data.name;
        if (!hasProperFormat) { score -= 15; issues++; }

        // Quantifying Impact
        if (data.hasQuantifiedResults < 2) { score -= 15; issues++; }
        else if (data.hasQuantifiedResults < 4) { score -= 5; }

        // Repetition
        if (data.repeatedPhrases.length > 2) { score -= 10; issues++; }

        // Spelling & Grammar
        if (data.spellingIssues.length > 0) { score -= 10 * Math.min(data.spellingIssues.length, 3); issues++; }

        // Action verbs
        if (data.actionVerbsUsed.length < 5) { score -= 10; }

        return { score: Math.max(0, Math.min(100, score)), issues };
    }

    calculateSectionsScore(data) {
        let score = 100;
        let issues = 0;
        const critical = ['contact', 'experience', 'education', 'skills'];
        const recommended = ['summary', 'projects', 'certifications'];

        for (const section of critical) {
            if (!data.sections[section]) { score -= 15; issues++; }
        }

        for (const section of recommended) {
            if (!data.sections[section]) { score -= 5; }
        }

        return { score: Math.max(0, Math.min(100, score)), issues };
    }

    calculateATSEssentialsScore(data) {
        let score = 100;
        let issues = 0;

        // Email present
        if (!data.email) { score -= 15; issues++; }
        
        // Phone present
        if (!data.phone) { score -= 10; issues++; }

        // Appropriate length
        if (data.wordCount < 200) { score -= 15; issues++; }
        else if (data.wordCount > 1500) { score -= 5; }

        // Skills section
        if (data.skills.length < 5) { score -= 15; issues++; }

        // LinkedIn
        if (!data.linkedin && !data.github) { score -= 5; }

        // Action verbs
        if (data.actionVerbsUsed.length < 3) { score -= 10; issues++; }

        return { score: Math.max(0, Math.min(100, score)), issues };
    }

    calculateTailoringScore(data) {
        let score = 100;
        let issues = 0;

        // Technical keywords
        const techSkills = data.skills.filter(s => this.atsKeywords.technical.includes(s.toLowerCase()));
        if (techSkills.length < 5) { score -= 20; issues++; }
        
        // Soft skills mention
        const softSkills = data.skills.filter(s => this.atsKeywords.softSkills.includes(s.toLowerCase()));
        if (softSkills.length < 2) { score -= 10; }

        // Summary/objective
        if (!data.sections.summary) { score -= 15; issues++; }

        return { score: Math.max(0, Math.min(100, score)), issues };
    }

    calculateParseRate(data) {
        let rate = 50; // Base rate

        if (data.name && data.name !== 'Your Name') rate += 8;
        if (data.email) rate += 8;
        if (data.phone) rate += 7;
        if (data.sections.experience) rate += 8;
        if (data.sections.education) rate += 7;
        if (data.sections.skills) rate += 7;
        if (data.skills.length > 5) rate += 5;

        return Math.min(98, rate);
    }

    getContentChecks(data) {
        const checks = [];

        // ATS Parse Rate
        const parseRate = this.calculateParseRate(data);
        checks.push({
            label: 'ATS Parse Rate',
            status: parseRate >= 80 ? 'pass' : parseRate >= 60 ? 'warn' : 'fail',
            tag: parseRate >= 80 ? 'No Issues' : '1 Issue',
            tagClass: parseRate >= 80 ? 'no-issues' : 'issues',
        });

        // Quantifying Impact
        const quantified = data.hasQuantifiedResults;
        checks.push({
            label: 'Quantifying Impact',
            status: quantified >= 4 ? 'pass' : quantified >= 2 ? 'warn' : 'fail',
            tag: quantified >= 4 ? 'No Issues' : quantified >= 2 ? 'Minor' : '1 Issue',
            tagClass: quantified >= 4 ? 'no-issues' : quantified >= 2 ? 'minor' : 'issues',
        });

        // Repetition
        const repeated = data.repeatedPhrases.length;
        checks.push({
            label: 'Repetition',
            status: repeated === 0 ? 'pass' : repeated <= 2 ? 'warn' : 'fail',
            tag: repeated === 0 ? 'No Issues' : `${repeated} Issue${repeated > 1 ? 's' : ''}`,
            tagClass: repeated === 0 ? 'no-issues' : 'issues',
        });

        // Spelling & Grammar
        const spelling = data.spellingIssues.length;
        checks.push({
            label: 'Spelling & Grammar',
            status: spelling === 0 ? 'pass' : 'fail',
            tag: spelling === 0 ? 'No Issues' : `${spelling} Issue${spelling > 1 ? 's' : ''}`,
            tagClass: spelling === 0 ? 'no-issues' : 'issues',
        });

        // Action Verbs
        const verbs = data.actionVerbsUsed.length;
        checks.push({
            label: 'Action Verbs Usage',
            status: verbs >= 8 ? 'pass' : verbs >= 4 ? 'warn' : 'fail',
            tag: verbs >= 8 ? 'No Issues' : verbs >= 4 ? 'Minor' : '1 Issue',
            tagClass: verbs >= 8 ? 'no-issues' : verbs >= 4 ? 'minor' : 'issues',
        });

        return checks;
    }

    getJobRoleRecommendations(data) {
        const textLower = this.resumeText.toLowerCase();
        const userSkills = data.skills.map(s => s.toLowerCase());
        const results = [];

        for (const role of this.jobRoles) {
            let score = 0;

            // Keyword matches
            for (const keyword of role.keywords) {
                if (textLower.includes(keyword)) score += 3;
            }

            // Skill matches
            let skillMatches = 0;
            for (const skill of role.skills) {
                if (userSkills.includes(skill) || textLower.includes(skill)) {
                    score += 2;
                    skillMatches++;
                }
            }

            if (score > 0) {
                results.push({
                    title: role.title,
                    description: role.description,
                    matchScore: Math.min(99, Math.round((score / (role.keywords.length * 3 + role.skills.length * 2)) * 100)),
                    matchedSkills: role.skills.filter(s => userSkills.includes(s) || textLower.includes(s)),
                    requiredSkills: role.skills,
                });
            }
        }

        // Sort by match score, return top 6
        results.sort((a, b) => b.matchScore - a.matchScore);
        return results.slice(0, 6);
    }

    getImprovements(data, contentScore, sectionsScore, atsScore) {
        const improvements = [];

        // Missing Summary
        if (!data.sections.summary) {
            improvements.push({
                title: '✍️ Add a Professional Summary',
                priority: 'high',
                description: 'A professional summary is the first thing recruiters and ATS systems scan. Add a 2-3 sentence summary highlighting your key strengths, experience level, and career goals.',
                example: 'Example: "Results-driven Software Engineer with 3+ years of experience building scalable web applications using React, Node.js, and AWS. Passionate about clean code architecture and delivering exceptional user experiences."'
            });
        }

        // Missing Skills Section
        if (!data.sections.skills || data.skills.length < 5) {
            improvements.push({
                title: '🎯 Strengthen Your Skills Section',
                priority: 'high',
                description: 'ATS systems heavily weight the skills section. Add a comprehensive list of technical and soft skills relevant to your target roles. Include at least 10-15 skills.',
                example: 'Tip: Organize skills by category — Programming Languages, Frameworks, Tools, Soft Skills.'
            });
        }

        // Quantifiable Achievements
        if (data.hasQuantifiedResults < 4) {
            improvements.push({
                title: '📊 Add Quantifiable Achievements',
                priority: 'high',
                description: 'Resumes with numbers and metrics are 40% more likely to catch a recruiter\'s eye. Add specific metrics to your experience bullets.',
                example: 'Instead of: "Improved website performance"\nWrite: "Improved website load time by 45%, reducing bounce rate by 20% and increasing user engagement by 30%"'
            });
        }

        // Action Verbs
        if (data.actionVerbsUsed.length < 5) {
            improvements.push({
                title: '💪 Use Stronger Action Verbs',
                priority: 'medium',
                description: 'Start each bullet point with a powerful action verb. Avoid passive language and generic verbs like "worked on" or "helped with".',
                example: 'Power verbs: Spearheaded, Orchestrated, Engineered, Pioneered, Streamlined, Accelerated, Transformed, Architected, Automated'
            });
        }

        // Missing Contact Info
        if (!data.email || !data.phone) {
            improvements.push({
                title: '📞 Complete Your Contact Information',
                priority: 'high',
                description: 'Missing contact information means recruiters can\'t reach you. Ensure your email, phone number, and professional links are clearly visible.',
                example: 'Must have: Email, Phone | Recommended: LinkedIn, GitHub/Portfolio, City/State'
            });
        }

        // Resume Length
        if (data.wordCount < 200) {
            improvements.push({
                title: '📝 Expand Your Resume Content',
                priority: 'high',
                description: 'Your resume appears too brief. Most effective resumes contain 400-800 words. Add more detail about your experiences, achievements, and skills.',
                example: 'For each role, aim for 3-5 bullet points highlighting specific accomplishments with measurable results.'
            });
        } else if (data.wordCount > 1200) {
            improvements.push({
                title: '✂️ Trim Your Resume',
                priority: 'medium',
                description: 'Your resume may be too lengthy. Keep it concise — 1 page for early career, 2 pages max for experienced professionals. Remove outdated or irrelevant information.',
                example: 'Focus on your last 10-15 years of experience. Remove high school education if you have a degree.'
            });
        }

        // Missing LinkedIn/GitHub
        if (!data.linkedin) {
            improvements.push({
                title: '🔗 Add LinkedIn Profile',
                priority: 'medium',
                description: '87% of recruiters use LinkedIn to vet candidates. Adding your LinkedIn URL increases your credibility and provides additional context about your career.',
                example: 'Format: linkedin.com/in/yourname — Make sure your LinkedIn profile is up-to-date and matches your resume.'
            });
        }

        // No Projects Section
        if (!data.sections.projects) {
            improvements.push({
                title: '🚀 Add a Projects Section',
                priority: 'medium',
                description: 'Showcasing relevant projects demonstrates practical skills and initiative. Include 2-3 projects with technologies used and outcomes achieved.',
                example: 'Format: Project Name | Tech Stack\n• Brief description of what you built\n• Key achievement or metric (e.g., "Served 10,000+ daily active users")'
            });
        }

        // Repetition Issues
        if (data.repeatedPhrases.length > 0) {
            const repeatedWords = data.repeatedPhrases.map(p => `"${p.word}" (${p.count}x)`).join(', ');
            improvements.push({
                title: '🔄 Reduce Repetitive Language',
                priority: 'low',
                description: `Overusing certain words makes your resume monotonous. Vary your vocabulary. Repeated words: ${repeatedWords}`,
                example: 'Use a thesaurus to find alternative expressions. Vary sentence structure and word choice across bullet points.'
            });
        }

        // Spelling Issues
        if (data.spellingIssues.length > 0) {
            improvements.push({
                title: '📝 Fix Spelling & Grammar Issues',
                priority: 'high',
                description: `Found ${data.spellingIssues.length} potential spelling/grammar issue(s). Even small errors can create a negative impression.`,
                example: data.spellingIssues.map(i => `"${i.found}" → "${i.suggestion}"`).join('\n')
            });
        }

        // No Certifications
        if (!data.sections.certifications) {
            improvements.push({
                title: '🏅 Consider Adding Certifications',
                priority: 'low',
                description: 'Professional certifications boost credibility and help your resume rank higher in ATS searches. Add relevant certifications if you have any.',
                example: 'Popular certifications: AWS Solutions Architect, Google Cloud Professional, PMP, Scrum Master, CompTIA, HubSpot, Coursera/Udemy certificates'
            });
        }

        return improvements;
    }

    /**
     * Generate an enhanced version of the resume
     */
    generateEnhancedResume(data) {
        const name = data.name || 'Your Name';
        const email = data.email || 'your.email@example.com';
        const phone = data.phone || '+1 (555) 000-0000';
        const linkedin = data.linkedin || '';
        const github = data.github || '';
        const location = data.location || '';

        // Determine role from extracted title or job recommendations
        const topRole = data.title ||
            (this.analysisResults.jobRoles && this.analysisResults.jobRoles.length > 0
                ? this.analysisResults.jobRoles[0].title
                : 'Software Engineer');

        // Extract skills
        const techSkills = data.skills.filter(s => this.atsKeywords.technical.includes(s.toLowerCase()));
        const softSkills = data.skills.filter(s => this.atsKeywords.softSkills.includes(s.toLowerCase()));

        // Generate enhanced summary using actual parsed data
        const summary = this.generateSummary(name, topRole, techSkills, data);

        // Build enhanced resume object with ALL extracted sections
        return {
            name,
            title: topRole,
            contact: { email, phone, linkedin, github, location },
            summary,
            skills: {
                technical: techSkills.length > 0 ? techSkills : [],
                soft: softSkills.length > 0 ? softSkills : ['Communication', 'Teamwork', 'Problem-solving'],
            },
            experience: data.experienceEntries,
            education: data.educationEntries,
            projects: data.projectEntries || [],
            achievements: data.achievementEntries || [],
            rawText: this.resumeText,
        };
    }

    generateSummary(name, role, skills, data) {
        const skillStr = skills.slice(0, 5).join(', ');
        const projectCount = (data.projectEntries || []).length;
        const expCount = data.experienceEntries.length;

        if (skillStr && projectCount > 0) {
            return `Results-driven ${role} with hands-on experience building impactful software solutions using ${skillStr}. Demonstrated ability to architect and deploy full-stack applications, with a strong focus on performance, scalability, and clean code. Passionate about AI, machine learning, and continuously delivering value through innovative technology.`;
        } else if (expCount > 0 && skillStr) {
            return `Results-oriented ${role} with proven expertise in ${skillStr}. Experienced in delivering high-impact solutions with a focus on quality, scalability, and user experience. Adept at collaborating with cross-functional teams to drive innovation and achieve business objectives.`;
        } else if (skillStr) {
            return `Motivated ${role} with strong proficiency in ${skillStr}. Passionate about building innovative solutions and continuously seeking opportunities to grow and contribute to impactful projects.`;
        } else {
            return `Dedicated ${role} committed to delivering excellent results and driving meaningful impact through technology.`;
        }
    }
}

// Export for use in app.js
window.ResumeAnalyzer = ResumeAnalyzer;
