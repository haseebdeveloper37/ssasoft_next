/**
 * Icons copied from the live site's service pages, keyed by page path, then by hero card label or service card title.
 * The files are in /public/icons/services/<page>/. Cards that have no entry keep their built-in icon.
 */
export const liveIcons: Record<string, { hero: Record<string, string>; cards: Record<string, string> }> = {
  "/services/ai-development/": {
    "hero": {
      "AI Agents": "/icons/services/ai-development/hero-1.svg",
      "Automation": "/icons/services/ai-development/hero-2.svg",
      "Analytics": "/icons/services/ai-development/hero-3.svg",
      "Data Flow": "/icons/services/ai-development/hero-4.svg"
    },
    "cards": {
      "AI Agentic Development": "/icons/services/ai-development/card-1.svg",
      "Generative AI Development Services": "/icons/services/ai-development/card-2.svg",
      "Predictive Analytics Services": "/icons/services/ai-development/card-3.svg",
      "Computer Vision Development Services": "/icons/services/ai-development/card-4.svg",
      "Natural Language Processing Services": "/icons/services/ai-development/card-5.svg",
      "AI Consulting Services": "/icons/services/ai-development/card-6.svg",
      "AI Chatbot Development Services": "/icons/services/ai-development/card-7.svg",
      "Robotic Process Automation Development Services": "/icons/services/ai-development/card-8.svg",
      "Workflow Automation": "/icons/services/ai-development/card-9.svg",
      "Machine Learning Development Services": "/icons/services/ai-development/card-10.svg"
    }
  },
  "/services/ai-development/ai-agent/": {
    "hero": {
      "AI Agents": "/icons/services/ai-development__ai-agent/hero-1.svg",
      "Autonomous Decisions": "/icons/services/ai-development__ai-agent/hero-2.svg",
      "Analytics": "/icons/services/ai-development__ai-agent/hero-3.svg",
      "Data Flow": "/icons/services/ai-development__ai-agent/hero-4.svg"
    },
    "cards": {
      "Custom AI Agents": "/icons/services/ai-development__ai-agent/card-1.svg",
      "RAG-Powered AI Agents": "/icons/services/ai-development__ai-agent/card-2.svg",
      "Workflow Automation Agents": "/icons/services/ai-development__ai-agent/card-3.svg",
      "Conversational AI Agents": "/icons/services/ai-development__ai-agent/card-4.svg",
      "Decision Support Agents": "/icons/services/ai-development__ai-agent/card-5.svg",
      "Multi-Agent Systems": "/icons/services/ai-development__ai-agent/card-6.svg",
      "Enterprise Integration Agents": "/icons/services/ai-development__ai-agent/card-7.svg"
    }
  },
  "/services/ai-development/ai-chatbot/": {
    "hero": {
      "AI Chatbots": "/icons/services/ai-development__ai-chatbot/hero-1.svg",
      "24/7 Support": "/icons/services/ai-development__ai-chatbot/hero-2.svg",
      "Lead Generation": "/icons/services/ai-development__ai-chatbot/hero-3.svg",
      "Smart Conversations": "/icons/services/ai-development__ai-chatbot/hero-4.svg"
    },
    "cards": {
      "AI Chatbot Consulting": "/icons/services/ai-development__ai-chatbot/card-1.svg",
      "Custom AI Chatbot Development": "/icons/services/ai-development__ai-chatbot/card-2.svg",
      "Website Chatbot Development": "/icons/services/ai-development__ai-chatbot/card-3.svg",
      "AI Chatbot App Development": "/icons/services/ai-development__ai-chatbot/card-4.svg",
      "Customer Support Chatbots": "/icons/services/ai-development__ai-chatbot/card-5.svg",
      "Sales and Lead Generation Chatbots": "/icons/services/ai-development__ai-chatbot/card-6.svg",
      "RAG-Based Knowledge Chatbots": "/icons/services/ai-development__ai-chatbot/card-7.svg",
      "Enterprise AI Chatbot Development": "/icons/services/ai-development__ai-chatbot/card-8.svg",
      "Chatbot Integration Services": "/icons/services/ai-development__ai-chatbot/card-9.svg",
      "Chatbot Maintenance and Improvement": "/icons/services/ai-development__ai-chatbot/card-10.svg"
    }
  },
  "/services/ai-development/ai-consulting/": {
    "hero": {
      "AI Strategy": "/icons/services/ai-development__ai-consulting/hero-1.svg",
      "Use Case Discovery": "/icons/services/ai-development__ai-consulting/hero-2.svg",
      "AI Roadmaps": "/icons/services/ai-development__ai-consulting/hero-3.svg",
      "Implementation Planning": "/icons/services/ai-development__ai-consulting/hero-4.svg"
    },
    "cards": {
      "AI Strategy Consulting": "/icons/services/ai-development__ai-consulting/card-1.svg",
      "AI Readiness Assessment": "/icons/services/ai-development__ai-consulting/card-2.svg",
      "AI Use Case Discovery": "/icons/services/ai-development__ai-consulting/card-3.svg",
      "AI Roadmap Development": "/icons/services/ai-development__ai-consulting/card-4.svg",
      "Generative AI and LLM Consulting": "/icons/services/ai-development__ai-consulting/card-5.svg",
      "AI Automation Consulting": "/icons/services/ai-development__ai-consulting/card-6.svg",
      "AI Integration Consulting": "/icons/services/ai-development__ai-consulting/card-7.svg",
      "Responsible AI and Governance Consulting": "/icons/services/ai-development__ai-consulting/card-8.svg"
    }
  },
  "/services/ai-development/computer-vision-development/": {
    "hero": {
      "Image Recognition": "/icons/services/ai-development__computer-vision-development/hero-1.svg",
      "Object Detection": "/icons/services/ai-development__computer-vision-development/hero-2.svg",
      "Video Analytics": "/icons/services/ai-development__computer-vision-development/hero-3.svg",
      "Visual Inspection": "/icons/services/ai-development__computer-vision-development/hero-4.svg"
    },
    "cards": {
      "Computer Vision Consulting": "/icons/services/ai-development__computer-vision-development/card-1.svg",
      "Computer Vision Software Development": "/icons/services/ai-development__computer-vision-development/card-2.svg",
      "Computer Vision Model Development": "/icons/services/ai-development__computer-vision-development/card-3.svg",
      "Computer Vision System Integration": "/icons/services/ai-development__computer-vision-development/card-4.svg",
      "Image and Video Analytics": "/icons/services/ai-development__computer-vision-development/card-5.svg",
      "OCR and Document Image Processing": "/icons/services/ai-development__computer-vision-development/card-6.svg",
      "Object Detection and Tracking": "/icons/services/ai-development__computer-vision-development/card-7.svg",
      "Visual Inspection Systems": "/icons/services/ai-development__computer-vision-development/card-8.svg",
      "Computer Vision Model Optimization": "/icons/services/ai-development__computer-vision-development/card-9.svg"
    }
  },
  "/services/ai-development/generative-ai/": {
    "hero": {
      "AI Content": "/icons/services/ai-development__generative-ai/hero-1.svg",
      "Generative Models": "/icons/services/ai-development__generative-ai/hero-2.svg",
      "AI Copilots": "/icons/services/ai-development__generative-ai/hero-3.svg",
      "Smart Creation": "/icons/services/ai-development__generative-ai/hero-4.svg"
    },
    "cards": {
      "Custom Generative AI Development": "/icons/services/ai-development__generative-ai/card-1.svg",
      "LLM Integration Services": "/icons/services/ai-development__generative-ai/card-2.svg",
      "Generative AI Chatbots": "/icons/services/ai-development__generative-ai/card-3.svg",
      "AI Copilot Development": "/icons/services/ai-development__generative-ai/card-4.svg",
      "RAG-Based AI Solutions": "/icons/services/ai-development__generative-ai/card-5.svg",
      "Document Intelligence Solutions": "/icons/services/ai-development__generative-ai/card-6.svg",
      "Generative AI Product Features": "/icons/services/ai-development__generative-ai/card-7.svg",
      "Model Fine-Tuning and Optimization": "/icons/services/ai-development__generative-ai/card-8.svg",
      "Generative AI Consulting": "/icons/services/ai-development__generative-ai/card-9.svg"
    }
  },
  "/services/ai-development/intelligent-automation/": {
    "hero": {
      "Process Automation": "/icons/services/ai-development__intelligent-automation/hero-1.svg",
      "AI Decisions": "/icons/services/ai-development__intelligent-automation/hero-2.svg",
      "Document Processing": "/icons/services/ai-development__intelligent-automation/hero-3.svg",
      "Smart Workflows": "/icons/services/ai-development__intelligent-automation/hero-4.svg"
    },
    "cards": {
      "Intelligent Automation Consulting Services": "/icons/services/ai-development__intelligent-automation/card-1.svg",
      "Process Discovery and Automation Planning": "/icons/services/ai-development__intelligent-automation/card-2.svg",
      "Intelligent Process Automation Development": "/icons/services/ai-development__intelligent-automation/card-3.svg",
      "Intelligent Document Processing Automation": "/icons/services/ai-development__intelligent-automation/card-4.svg",
      "Automation Integration and Support": "/icons/services/ai-development__intelligent-automation/card-5.svg"
    }
  },
  "/services/ai-development/machine-learning-development/": {
    "hero": {
      "ML Models": "/icons/services/ai-development__machine-learning-development/hero-1.svg",
      "Predictive Models": "/icons/services/ai-development__machine-learning-development/hero-2.svg",
      "Recommendations": "/icons/services/ai-development__machine-learning-development/hero-3.svg",
      "Model Training": "/icons/services/ai-development__machine-learning-development/hero-4.svg"
    },
    "cards": {
      "Machine Learning Consulting": "/icons/services/ai-development__machine-learning-development/card-1.svg",
      "Custom Machine Learning Model Development": "/icons/services/ai-development__machine-learning-development/card-2.svg",
      "Machine Learning Software Development": "/icons/services/ai-development__machine-learning-development/card-3.svg",
      "Machine Learning App Development Services": "/icons/services/ai-development__machine-learning-development/card-4.svg",
      "Predictive Model Development": "/icons/services/ai-development__machine-learning-development/card-5.svg",
      "Recommendation Engine Development": "/icons/services/ai-development__machine-learning-development/card-6.svg",
      "Anomaly Detection Systems": "/icons/services/ai-development__machine-learning-development/card-7.svg",
      "Customer Segmentation Models": "/icons/services/ai-development__machine-learning-development/card-8.svg",
      "ML Integration Services": "/icons/services/ai-development__machine-learning-development/card-9.svg",
      "ML Model Monitoring and Improvement": "/icons/services/ai-development__machine-learning-development/card-10.svg"
    }
  },
  "/services/ai-development/natural-language-processing-nlp/": {
    "hero": {
      "Language AI": "/icons/services/ai-development__natural-language-processing-nlp/hero-1.svg",
      "Text Analysis": "/icons/services/ai-development__natural-language-processing-nlp/hero-2.svg",
      "Sentiment Analysis": "/icons/services/ai-development__natural-language-processing-nlp/hero-3.svg",
      "Intelligent Search": "/icons/services/ai-development__natural-language-processing-nlp/hero-4.svg"
    },
    "cards": {
      "NLP Consulting": "/icons/services/ai-development__natural-language-processing-nlp/card-1.svg",
      "Custom NLP Software Development": "/icons/services/ai-development__natural-language-processing-nlp/card-2.svg",
      "Text Classification Systems": "/icons/services/ai-development__natural-language-processing-nlp/card-3.svg",
      "Sentiment Analysis Solutions": "/icons/services/ai-development__natural-language-processing-nlp/card-4.svg",
      "Intent Detection": "/icons/services/ai-development__natural-language-processing-nlp/card-5.svg",
      "Named Entity Recognition": "/icons/services/ai-development__natural-language-processing-nlp/card-6.svg",
      "Speech-to-Text and Transcript Analysis": "/icons/services/ai-development__natural-language-processing-nlp/card-7.svg",
      "NLP Integration and Maintenance": "/icons/services/ai-development__natural-language-processing-nlp/card-8.svg"
    }
  },
  "/services/ai-development/predictive-analytics/": {
    "hero": {
      "Forecasting": "/icons/services/ai-development__predictive-analytics/hero-1.svg",
      "Risk Analysis": "/icons/services/ai-development__predictive-analytics/hero-2.svg",
      "Trend Detection": "/icons/services/ai-development__predictive-analytics/hero-3.svg",
      "Predictive Insights": "/icons/services/ai-development__predictive-analytics/hero-4.svg"
    },
    "cards": {
      "Predictive Analytics Consulting": "/icons/services/ai-development__predictive-analytics/card-1.svg",
      "Predictive Analytics Software Development": "/icons/services/ai-development__predictive-analytics/card-2.svg",
      "Predictive Analytics Tool Integration": "/icons/services/ai-development__predictive-analytics/card-3.svg",
      "Machine Learning Model Development": "/icons/services/ai-development__predictive-analytics/card-4.svg",
      "Forecasting Dashboards and Reports": "/icons/services/ai-development__predictive-analytics/card-5.svg",
      "Predictive Alerts and Automation": "/icons/services/ai-development__predictive-analytics/card-6.svg",
      "Data Preparation and Pipeline Development": "/icons/services/ai-development__predictive-analytics/card-7.svg",
      "Ongoing Model Monitoring and Improvement": "/icons/services/ai-development__predictive-analytics/card-8.svg"
    }
  },
  "/services/ai-development/robotic-process-automation-rpa/": {
    "hero": {
      "Digital Bots": "/icons/services/ai-development__robotic-process-automation-rpa/hero-1.svg",
      "Task Automation": "/icons/services/ai-development__robotic-process-automation-rpa/hero-2.svg",
      "Data Processing": "/icons/services/ai-development__robotic-process-automation-rpa/hero-3.svg",
      "System Integration": "/icons/services/ai-development__robotic-process-automation-rpa/hero-4.svg"
    },
    "cards": {
      "RPA Consulting Services": "/icons/services/ai-development__robotic-process-automation-rpa/card-1.svg",
      "RPA Process Assessment": "/icons/services/ai-development__robotic-process-automation-rpa/card-2.svg",
      "Custom RPA Bot Development": "/icons/services/ai-development__robotic-process-automation-rpa/card-3.svg",
      "RPA Solution Implementation": "/icons/services/ai-development__robotic-process-automation-rpa/card-4.svg",
      "RPA Integration Services": "/icons/services/ai-development__robotic-process-automation-rpa/card-5.svg",
      "AI-Enhanced RPA Automation": "/icons/services/ai-development__robotic-process-automation-rpa/card-6.svg",
      "RPA Migration Services": "/icons/services/ai-development__robotic-process-automation-rpa/card-7.svg",
      "RPA Maintenance and Support": "/icons/services/ai-development__robotic-process-automation-rpa/card-8.svg"
    }
  },
  "/services/ai-development/workflow-automation/": {
    "hero": {
      "Smart Workflows": "/icons/services/ai-development__workflow-automation/hero-1.svg",
      "Task Automation": "/icons/services/ai-development__workflow-automation/hero-2.svg",
      "Approvals": "/icons/services/ai-development__workflow-automation/hero-3.svg",
      "Process Tracking": "/icons/services/ai-development__workflow-automation/hero-4.svg"
    },
    "cards": {
      "Workflow Automation Consulting": "/icons/services/ai-development__workflow-automation/card-1.svg",
      "Workflow Process Assessment": "/icons/services/ai-development__workflow-automation/card-2.svg",
      "Custom Workflow Automation Development": "/icons/services/ai-development__workflow-automation/card-3.svg",
      "Digital Workflow Automation": "/icons/services/ai-development__workflow-automation/card-4.svg",
      "Workflow Integration Services": "/icons/services/ai-development__workflow-automation/card-5.svg",
      "Office Workflow Solutions": "/icons/services/ai-development__workflow-automation/card-6.svg",
      "Automated Workflow Solutions": "/icons/services/ai-development__workflow-automation/card-7.svg",
      "Workflow Optimization and Support": "/icons/services/ai-development__workflow-automation/card-8.svg"
    }
  },
  "/services/custom-software-development/": {
    "hero": {
      "Tailored Development": "/icons/services/custom-software-development/hero-1.svg",
      "Seamless Experience": "/icons/services/custom-software-development/hero-2.svg",
      "Flexible Architecture": "/icons/services/custom-software-development/hero-3.svg",
      "Future Ready": "/icons/services/custom-software-development/hero-4.svg"
    },
    "cards": {
      "Software Development Consulting Services": "/icons/services/custom-software-development/card-1.svg",
      "Enterprise Software Development": "/icons/services/custom-software-development/card-2.svg",
      "Software Product Development": "/icons/services/custom-software-development/card-3.svg",
      "SaaS Development Services": "/icons/services/custom-software-development/card-4.svg",
      "MVP Development Services": "/icons/services/custom-software-development/card-5.svg",
      "API Development Services": "/icons/services/custom-software-development/card-6.svg",
      "Software Integration Services": "/icons/services/custom-software-development/card-7.svg",
      "Legacy System Modernization": "/icons/services/custom-software-development/card-8.svg",
      "Cloud-Native Application Development": "/icons/services/custom-software-development/card-9.svg",
      "Microservices Development Services": "/icons/services/custom-software-development/card-10.svg",
      "Software Maintenance and Support Services": "/icons/services/custom-software-development/card-11.svg"
    }
  },
  "/services/custom-software-development/api-development/": {
    "hero": {
      "API Design": "/icons/services/custom-software-development__api-development/hero-1.svg",
      "Integration": "/icons/services/custom-software-development__api-development/hero-2.svg",
      "Connectivity": "/icons/services/custom-software-development__api-development/hero-3.svg",
      "Security": "/icons/services/custom-software-development__api-development/hero-4.svg"
    },
    "cards": {
      "API Consulting and Strategy": "/icons/services/custom-software-development__api-development/card-1.svg",
      "API Architecture and Contract Design": "/icons/services/custom-software-development__api-development/card-2.svg",
      "Custom API Development": "/icons/services/custom-software-development__api-development/card-3.svg",
      "REST API Development Services": "/icons/services/custom-software-development__api-development/card-4.svg",
      "GraphQL and gRPC API Development": "/icons/services/custom-software-development__api-development/card-5.svg",
      "Web, Mobile, and SaaS API Development": "/icons/services/custom-software-development__api-development/card-6.svg",
      "Public, Partner, and Internal APIs": "/icons/services/custom-software-development__api-development/card-7.svg",
      "API Gateway and Management": "/icons/services/custom-software-development__api-development/card-8.svg",
      "API Security and Quality Assurance": "/icons/services/custom-software-development__api-development/card-9.svg",
      "API Documentation and Developer Support": "/icons/services/custom-software-development__api-development/card-10.svg",
      "API Modernization and Versioning": "/icons/services/custom-software-development__api-development/card-11.svg",
      "API Maintenance and Lifecycle Support": "/icons/services/custom-software-development__api-development/card-12.svg"
    }
  },
  "/services/custom-software-development/cloud-native-application-development/": {
    "hero": {
      "Cloud": "/icons/services/custom-software-development__cloud-native-application-development/hero-1.svg",
      "Microservices": "/icons/services/custom-software-development__cloud-native-application-development/hero-2.svg",
      "Scalability": "/icons/services/custom-software-development__cloud-native-application-development/hero-3.svg",
      "Security": "/icons/services/custom-software-development__cloud-native-application-development/hero-4.svg"
    },
    "cards": {
      "Cloud-Native Consulting and Architecture": "/icons/services/custom-software-development__cloud-native-application-development/card-1.svg",
      "Custom Cloud-Native Application Development": "/icons/services/custom-software-development__cloud-native-application-development/card-2.svg",
      "Cloud-Native Re-Architecture and Modernization": "/icons/services/custom-software-development__cloud-native-application-development/card-3.svg",
      "Serverless and Event-Driven Application Development": "/icons/services/custom-software-development__cloud-native-application-development/card-4.svg",
      "Containerization and Kubernetes Engineering": "/icons/services/custom-software-development__cloud-native-application-development/card-5.svg",
      "Cloud Infrastructure Automation and Resilience": "/icons/services/custom-software-development__cloud-native-application-development/card-6.svg"
    }
  },
  "/services/custom-software-development/enterprise-software-development/": {
    "hero": {
      "Enterprise": "/icons/services/custom-software-development__enterprise-software-development/hero-1.svg",
      "Automation": "/icons/services/custom-software-development__enterprise-software-development/hero-2.svg",
      "Integration": "/icons/services/custom-software-development__enterprise-software-development/hero-3.svg",
      "Scalability": "/icons/services/custom-software-development__enterprise-software-development/hero-4.svg"
    },
    "cards": {
      "Enterprise Software Consulting": "/icons/services/custom-software-development__enterprise-software-development/card-1.svg",
      "Custom Enterprise Software Development": "/icons/services/custom-software-development__enterprise-software-development/card-2.svg",
      "Enterprise Application Architecture": "/icons/services/custom-software-development__enterprise-software-development/card-3.svg",
      "Enterprise System Integration": "/icons/services/custom-software-development__enterprise-software-development/card-4.svg",
      "Legacy Software Modernization": "/icons/services/custom-software-development__enterprise-software-development/card-5.svg",
      "Enterprise Data and Analytics": "/icons/services/custom-software-development__enterprise-software-development/card-6.svg",
      "Enterprise Software Testing and QA": "/icons/services/custom-software-development__enterprise-software-development/card-7.svg",
      "Maintenance and Continuous Improvement": "/icons/services/custom-software-development__enterprise-software-development/card-8.svg"
    }
  },
  "/services/custom-software-development/legacy-application-modernization/": {
    "hero": {
      "Migration": "/icons/services/custom-software-development__legacy-application-modernization/hero-1.svg",
      "Modernization": "/icons/services/custom-software-development__legacy-application-modernization/hero-2.svg",
      "Cloud Upgrade": "/icons/services/custom-software-development__legacy-application-modernization/hero-3.svg",
      "Security": "/icons/services/custom-software-development__legacy-application-modernization/hero-4.svg"
    },
    "cards": {
      "Legacy Application Assessment and Roadmap": "/icons/services/custom-software-development__legacy-application-modernization/card-1.svg",
      "Application Reengineering and Code Refactoring": "/icons/services/custom-software-development__legacy-application-modernization/card-2.svg",
      "Application Replatforming": "/icons/services/custom-software-development__legacy-application-modernization/card-3.svg",
      "Architecture Modernization": "/icons/services/custom-software-development__legacy-application-modernization/card-4.svg",
      "Cloud Application Modernization": "/icons/services/custom-software-development__legacy-application-modernization/card-5.svg",
      "Legacy UI/UX Modernization": "/icons/services/custom-software-development__legacy-application-modernization/card-6.svg",
      "API Enablement and System Connectivity": "/icons/services/custom-software-development__legacy-application-modernization/card-7.svg",
      "Database and Data Modernization": "/icons/services/custom-software-development__legacy-application-modernization/card-8.svg",
      "Security and Access Modernization": "/icons/services/custom-software-development__legacy-application-modernization/card-9.svg",
      "Legacy Application Testing and Deployment": "/icons/services/custom-software-development__legacy-application-modernization/card-10.svg",
      "Application Maintenance and Continuous Modernization": "/icons/services/custom-software-development__legacy-application-modernization/card-11.svg"
    }
  },
  "/services/custom-software-development/mvp-development/": {
    "hero": {
      "Ideation": "/icons/services/custom-software-development__mvp-development/hero-1.svg",
      "Prototyping": "/icons/services/custom-software-development__mvp-development/hero-2.svg",
      "Validation": "/icons/services/custom-software-development__mvp-development/hero-3.svg",
      "Launch": "/icons/services/custom-software-development__mvp-development/hero-4.svg"
    },
    "cards": {
      "Product Discovery and Concept Validation": "/icons/services/custom-software-development__mvp-development/card-1.svg",
      "Market Research and User Validation": "/icons/services/custom-software-development__mvp-development/card-2.svg",
      "MVP Feature Prioritization": "/icons/services/custom-software-development__mvp-development/card-3.svg",
      "Proof of Concept Development": "/icons/services/custom-software-development__mvp-development/card-4.svg",
      "MVP Prototype Design": "/icons/services/custom-software-development__mvp-development/card-5.svg",
      "MVP UI/UX Design": "/icons/services/custom-software-development__mvp-development/card-6.svg",
      "Front-End Development": "/icons/services/custom-software-development__mvp-development/card-7.svg",
      "Back-End Development": "/icons/services/custom-software-development__mvp-development/card-8.svg",
      "API and Third-Party Integration": "/icons/services/custom-software-development__mvp-development/card-9.svg",
      "Quality Assurance and MVP Testing": "/icons/services/custom-software-development__mvp-development/card-10.svg",
      "Deployment and Launch Support": "/icons/services/custom-software-development__mvp-development/card-11.svg",
      "Post-Launch Support and Improvement": "/icons/services/custom-software-development__mvp-development/card-12.svg"
    }
  },
  "/services/custom-software-development/saas-development/": {
    "hero": {
      "Cloud": "/icons/services/custom-software-development__saas-development/hero-1.svg",
      "Multi-Tenant": "/icons/services/custom-software-development__saas-development/hero-2.svg",
      "Subscriptions": "/icons/services/custom-software-development__saas-development/hero-3.svg",
      "Scalability": "/icons/services/custom-software-development__saas-development/hero-4.svg"
    },
    "cards": {
      "SaaS Product Strategy": "/icons/services/custom-software-development__saas-development/card-1.svg",
      "SaaS MVP Development": "/icons/services/custom-software-development__saas-development/card-2.svg",
      "Custom SaaS Application Development": "/icons/services/custom-software-development__saas-development/card-3.svg",
      "Multi-Tenant SaaS Architecture": "/icons/services/custom-software-development__saas-development/card-4.svg",
      "SaaS Billing and Subscription Systems": "/icons/services/custom-software-development__saas-development/card-5.svg",
      "SaaS UX/UI Design": "/icons/services/custom-software-development__saas-development/card-6.svg",
      "SaaS Integration and API Development": "/icons/services/custom-software-development__saas-development/card-7.svg",
      "SaaS Migration and Modernization": "/icons/services/custom-software-development__saas-development/card-8.svg",
      "SaaS Security and Compliance": "/icons/services/custom-software-development__saas-development/card-9.svg",
      "SaaS Support and Product Growth": "/icons/services/custom-software-development__saas-development/card-10.svg"
    }
  },
  "/services/custom-software-development/software-development-consulting/": {
    "hero": {
      "Strategy": "/icons/services/custom-software-development__software-development-consulting/hero-1.svg",
      "Architecture": "/icons/services/custom-software-development__software-development-consulting/hero-2.svg",
      "Technology": "/icons/services/custom-software-development__software-development-consulting/hero-3.svg",
      "Transformation": "/icons/services/custom-software-development__software-development-consulting/hero-4.svg"
    },
    "cards": {
      "Software Strategy and Business Alignment": "/icons/services/custom-software-development__software-development-consulting/card-1.svg",
      "Product Discovery and Requirements Consulting": "/icons/services/custom-software-development__software-development-consulting/card-2.svg",
      "Software Architecture and Design Consulting": "/icons/services/custom-software-development__software-development-consulting/card-3.svg",
      "Technology Stack and Platform Selection": "/icons/services/custom-software-development__software-development-consulting/card-4.svg",
      "Build, Buy, Integrate, or Modernize Advisory": "/icons/services/custom-software-development__software-development-consulting/card-5.svg",
      "Web, Mobile, and Application Development Consulting": "/icons/services/custom-software-development__software-development-consulting/card-6.svg",
      "Development Roadmap, Scope, and Cost Planning": "/icons/services/custom-software-development__software-development-consulting/card-7.svg",
      "SDLC, Quality, and DevOps Consulting": "/icons/services/custom-software-development__software-development-consulting/card-8.svg"
    }
  },
  "/services/custom-software-development/software-integration/": {
    "hero": {
      "Strategy": "/icons/services/custom-software-development__software-integration/hero-1.svg",
      "Architecture": "/icons/services/custom-software-development__software-integration/hero-2.svg",
      "Technology": "/icons/services/custom-software-development__software-integration/hero-3.svg",
      "Transformation": "/icons/services/custom-software-development__software-integration/hero-4.svg"
    },
    "cards": {
      "Software Integration Consulting and Architecture": "/icons/services/custom-software-development__software-integration/card-1.svg",
      "Custom Application Integration": "/icons/services/custom-software-development__software-integration/card-2.svg",
      "API and Third-Party Integration": "/icons/services/custom-software-development__software-integration/card-3.svg",
      "CRM, ERP, and Business Platform Integration": "/icons/services/custom-software-development__software-integration/card-4.svg",
      "Cloud, Hybrid, and Legacy Integration": "/icons/services/custom-software-development__software-integration/card-5.svg",
      "Data Synchronization and Transformation": "/icons/services/custom-software-development__software-integration/card-6.svg",
      "Middleware, iPaaS, and Event-Driven Integration": "/icons/services/custom-software-development__software-integration/card-7.svg",
      "Integration Testing, Monitoring, and Support": "/icons/services/custom-software-development__software-integration/card-8.svg"
    }
  },
  "/services/custom-software-development/software-maintenance-and-support/": {
    "hero": {
      "Monitoring": "/icons/services/custom-software-development__software-maintenance-and-support/hero-1.svg",
      "Bug Fixes": "/icons/services/custom-software-development__software-maintenance-and-support/hero-2.svg",
      "Optimization": "/icons/services/custom-software-development__software-maintenance-and-support/hero-3.svg",
      "Support": "/icons/services/custom-software-development__software-maintenance-and-support/hero-4.svg"
    },
    "cards": {
      "Corrective Maintenance": "/icons/services/custom-software-development__software-maintenance-and-support/card-1.svg",
      "Adaptive Maintenance": "/icons/services/custom-software-development__software-maintenance-and-support/card-2.svg",
      "Preventive Maintenance": "/icons/services/custom-software-development__software-maintenance-and-support/card-3.svg",
      "Performance Optimization": "/icons/services/custom-software-development__software-maintenance-and-support/card-4.svg",
      "Security and Version Updates": "/icons/services/custom-software-development__software-maintenance-and-support/card-5.svg",
      "Application Support and Enhancements": "/icons/services/custom-software-development__software-maintenance-and-support/card-6.svg"
    }
  },
  "/services/custom-software-development/software-product-development/": {
    "hero": {
      "Strategy": "/icons/services/custom-software-development__software-product-development/hero-1.svg",
      "Design": "/icons/services/custom-software-development__software-product-development/hero-2.svg",
      "Development": "/icons/services/custom-software-development__software-product-development/hero-3.svg",
      "Growth": "/icons/services/custom-software-development__software-product-development/hero-4.svg"
    },
    "cards": {
      "Product Discovery and Consulting": "/icons/services/custom-software-development__software-product-development/card-1.svg",
      "Product Strategy and Roadmapping": "/icons/services/custom-software-development__software-product-development/card-2.svg",
      "Proof of Concept and MVP Development": "/icons/services/custom-software-development__software-product-development/card-3.svg",
      "UX/UI and Product Design": "/icons/services/custom-software-development__software-product-development/card-4.svg",
      "Custom Software Product Development": "/icons/services/custom-software-development__software-product-development/card-5.svg",
      "API and System Integration": "/icons/services/custom-software-development__software-product-development/card-6.svg",
      "Software Product Modernization": "/icons/services/custom-software-development__software-product-development/card-7.svg",
      "QA, DevOps and Product Support": "/icons/services/custom-software-development__software-product-development/card-8.svg"
    }
  },
  "/services/digital-marketing/": {
    "hero": {
      "Marketing Strategy": "/icons/services/digital-marketing/hero-1.svg",
      "Multi-Channel Reach": "/icons/services/digital-marketing/hero-2.svg",
      "Lead Generation": "/icons/services/digital-marketing/hero-3.svg",
      "Campaign Analytics": "/icons/services/digital-marketing/hero-4.svg"
    },
    "cards": {
      "Search Engine Optimization Services": "/icons/services/digital-marketing/card-1.svg",
      "Pay Per Click (PPC) Services": "/icons/services/digital-marketing/card-2.svg",
      "Social Media Marketing Services": "/icons/services/digital-marketing/card-3.svg",
      "Content Marketing Services": "/icons/services/digital-marketing/card-4.svg"
    }
  },
  "/services/digital-marketing/content-marketing/": {
    "hero": {
      "Search Intent": "/icons/services/digital-marketing__content-marketing/hero-1.svg",
      "Social Content": "/icons/services/digital-marketing__content-marketing/hero-2.svg",
      "AI Discovery": "/icons/services/digital-marketing__content-marketing/hero-3.svg",
      "Content Strategy": "/icons/services/digital-marketing__content-marketing/hero-4.svg"
    },
    "cards": {
      "Content Strategy & Planning": "/icons/services/digital-marketing__content-marketing/card-1.svg",
      "Blog & Article Content": "/icons/services/digital-marketing__content-marketing/card-2.svg",
      "SEO Content Optimization": "/icons/services/digital-marketing__content-marketing/card-3.svg",
      "Website & Landing Page Content": "/icons/services/digital-marketing__content-marketing/card-4.svg",
      "Case Studies, Guides & Whitepapers": "/icons/services/digital-marketing__content-marketing/card-5.svg",
      "Visual & Multimedia Content": "/icons/services/digital-marketing__content-marketing/card-6.svg",
      "Social & Campaign Content": "/icons/services/digital-marketing__content-marketing/card-7.svg",
      "Content Performance & Optimization": "/icons/services/digital-marketing__content-marketing/card-8.svg"
    }
  },
  "/services/digital-marketing/seo-services/": {
    "hero": {
      "Search Intent": "/icons/services/digital-marketing__seo-services/hero-1.svg",
      "Keyword Strategy": "/icons/services/digital-marketing__seo-services/hero-2.svg",
      "Technical SEO": "/icons/services/digital-marketing__seo-services/hero-3.svg",
      "Organic Rankings": "/icons/services/digital-marketing__seo-services/hero-4.svg"
    },
    "cards": {
      "SEO Audit & Strategy": "/icons/services/digital-marketing__seo-services/card-1.svg",
      "Technical SEO Services": "/icons/services/digital-marketing__seo-services/card-2.svg",
      "On-Page SEO": "/icons/services/digital-marketing__seo-services/card-3.svg",
      "Local SEO Services": "/icons/services/digital-marketing__seo-services/card-4.svg",
      "Ecommerce SEO Services": "/icons/services/digital-marketing__seo-services/card-5.svg",
      "Off-Page SEO & Authority Building": "/icons/services/digital-marketing__seo-services/card-6.svg",
      "SEO Measurement & Continuous Optimization": "/icons/services/digital-marketing__seo-services/card-7.svg"
    }
  },
  "/services/digital-marketing/social-media-marketing/": {
    "hero": {
      "Audience Insights": "/icons/services/digital-marketing__social-media-marketing/hero-1.svg",
      "Social Strategy": "/icons/services/digital-marketing__social-media-marketing/hero-2.svg",
      "Content Creation": "/icons/services/digital-marketing__social-media-marketing/hero-3.svg",
      "Community Growth": "/icons/services/digital-marketing__social-media-marketing/hero-4.svg"
    },
    "cards": {
      "Social Media Strategy": "/icons/services/digital-marketing__social-media-marketing/card-1.svg",
      "Social Media Management Services": "/icons/services/digital-marketing__social-media-marketing/card-2.svg",
      "Social Media Content Planning": "/icons/services/digital-marketing__social-media-marketing/card-3.svg",
      "Social Media Content Creation": "/icons/services/digital-marketing__social-media-marketing/card-4.svg",
      "Community Management & Engagement": "/icons/services/digital-marketing__social-media-marketing/card-5.svg",
      "Paid Social Media Advertising": "/icons/services/digital-marketing__social-media-marketing/card-6.svg",
      "Social Media Analytics & Reporting": "/icons/services/digital-marketing__social-media-marketing/card-7.svg"
    }
  },
  "/services/ecommerce-development/": {
    "hero": {
      "Custom Online Stores": "/icons/services/ecommerce-development/hero-1.svg",
      "Shopping Experience": "/icons/services/ecommerce-development/hero-2.svg",
      "Secure Payments": "/icons/services/ecommerce-development/hero-3.svg",
      "Sales Growth": "/icons/services/ecommerce-development/hero-4.svg"
    },
    "cards": {
      "Ecommerce Website Development": "/icons/services/ecommerce-development/card-1.svg",
      "Custom Ecommerce Development": "/icons/services/ecommerce-development/card-2.svg",
      "Shopify Development": "/icons/services/ecommerce-development/card-3.svg",
      "Ecommerce App Development": "/icons/services/ecommerce-development/card-4.svg",
      "Ecommerce API & System Integration": "/icons/services/ecommerce-development/card-5.svg",
      "Ecommerce Migration & Replatforming": "/icons/services/ecommerce-development/card-6.svg",
      "Ecommerce Maintenance & Support": "/icons/services/ecommerce-development/card-7.svg"
    }
  },
  "/services/ecommerce-development/shopify-development/": {
    "hero": {
      "Custom Storefronts": "/icons/services/ecommerce-development__shopify-development/hero-1.svg",
      "Theme Customization": "/icons/services/ecommerce-development__shopify-development/hero-2.svg",
      "App Integrations": "/icons/services/ecommerce-development__shopify-development/hero-3.svg",
      "Sales Optimization": "/icons/services/ecommerce-development__shopify-development/hero-4.svg"
    },
    "cards": {
      "Shopify Store Development & Redesign": "/icons/services/ecommerce-development__shopify-development/card-1.svg",
      "Custom Shopify Theme Development": "/icons/services/ecommerce-development__shopify-development/card-2.svg",
      "Shopify Migration & Replatforming": "/icons/services/ecommerce-development__shopify-development/card-3.svg",
      "Shopify App & Third-Party Integration": "/icons/services/ecommerce-development__shopify-development/card-4.svg",
      "Shopify Plus Development": "/icons/services/ecommerce-development__shopify-development/card-5.svg",
      "Shopify Performance Optimization": "/icons/services/ecommerce-development__shopify-development/card-6.svg",
      "Shopify Maintenance & Support": "/icons/services/ecommerce-development__shopify-development/card-7.svg"
    }
  },
  "/services/mobile-app-development/": {
    "hero": {
      "Android Development": "/icons/services/mobile-app-development/hero-1.svg",
      "iOS Development": "/icons/services/mobile-app-development/hero-2.svg",
      "Cross-Platform": "/icons/services/mobile-app-development/hero-3.svg",
      "App Performance": "/icons/services/mobile-app-development/hero-4.svg"
    },
    "cards": {
      "Custom Mobile App Development": "/icons/services/mobile-app-development/card-1.svg",
      "iOS App Development": "/icons/services/mobile-app-development/card-2.svg",
      "Android App Development": "/icons/services/mobile-app-development/card-3.svg",
      "Cross-Platform App Development": "/icons/services/mobile-app-development/card-4.svg",
      "Mobile UX/UI Design": "/icons/services/mobile-app-development/card-5.svg",
      "Backend and API Integration": "/icons/services/mobile-app-development/card-6.svg",
      "Mobile App Testing and Deployment": "/icons/services/mobile-app-development/card-7.svg",
      "App Modernization and Support": "/icons/services/mobile-app-development/card-8.svg"
    }
  },
  "/services/mobile-app-development/android-app-development/": {
    "hero": {
      "Native Apps": "/icons/services/mobile-app-development__android-app-development/hero-1.svg",
      "Material UI": "/icons/services/mobile-app-development__android-app-development/hero-2.svg",
      "Performance": "/icons/services/mobile-app-development__android-app-development/hero-3.svg",
      "Security": "/icons/services/mobile-app-development__android-app-development/hero-4.svg"
    },
    "cards": {
      "Android App Strategy and Consulting": "/icons/services/mobile-app-development__android-app-development/card-1.svg",
      "Custom Native Android Development": "/icons/services/mobile-app-development__android-app-development/card-2.svg",
      "Android UX/UI and Adaptive Design": "/icons/services/mobile-app-development__android-app-development/card-3.svg",
      "Backend and API Integration": "/icons/services/mobile-app-development__android-app-development/card-4.svg",
      "Android App Testing and Optimization": "/icons/services/mobile-app-development__android-app-development/card-5.svg",
      "Google Play Deployment": "/icons/services/mobile-app-development__android-app-development/card-6.svg",
      "Android App Modernization and Support": "/icons/services/mobile-app-development__android-app-development/card-7.svg"
    }
  },
  "/services/mobile-app-development/flutter-app-development/": {
    "hero": {
      "Cross-Platform": "/icons/services/mobile-app-development__flutter-app-development/hero-1.svg",
      "Single Codebase": "/icons/services/mobile-app-development__flutter-app-development/hero-2.svg",
      "Fast Development": "/icons/services/mobile-app-development__flutter-app-development/hero-3.svg",
      "Scalability": "/icons/services/mobile-app-development__flutter-app-development/hero-4.svg"
    },
    "cards": {
      "Flutter App Consulting and Architecture": "/icons/services/mobile-app-development__flutter-app-development/card-1.svg",
      "Custom Flutter App Development": "/icons/services/mobile-app-development__flutter-app-development/card-2.svg",
      "Flutter UX/UI Design": "/icons/services/mobile-app-development__flutter-app-development/card-3.svg",
      "Backend and API Integration": "/icons/services/mobile-app-development__flutter-app-development/card-4.svg",
      "Flutter Migration and Add-to-App": "/icons/services/mobile-app-development__flutter-app-development/card-5.svg",
      "Flutter App Testing and Optimization": "/icons/services/mobile-app-development__flutter-app-development/card-6.svg",
      "Deployment, Maintenance and Support": "/icons/services/mobile-app-development__flutter-app-development/card-7.svg"
    }
  },
  "/services/mobile-app-development/ios-app-development/": {
    "hero": {
      "Native iOS": "/icons/services/mobile-app-development__ios-app-development/hero-1.svg",
      "Swift Development": "/icons/services/mobile-app-development__ios-app-development/hero-2.svg",
      "User Experience": "/icons/services/mobile-app-development__ios-app-development/hero-3.svg",
      "Security": "/icons/services/mobile-app-development__ios-app-development/hero-4.svg"
    },
    "cards": {
      "iOS App Strategy and Consulting": "/icons/services/mobile-app-development__ios-app-development/card-1.svg",
      "Custom iPhone App Development": "/icons/services/mobile-app-development__ios-app-development/card-2.svg",
      "iPad Application Development": "/icons/services/mobile-app-development__ios-app-development/card-3.svg",
      "iOS UX/UI Design and Prototyping": "/icons/services/mobile-app-development__ios-app-development/card-4.svg",
      "Backend and API Integration": "/icons/services/mobile-app-development__ios-app-development/card-5.svg",
      "iOS Testing and App Store Deployment": "/icons/services/mobile-app-development__ios-app-development/card-6.svg",
      "iOS App Modernization and Support": "/icons/services/mobile-app-development__ios-app-development/card-7.svg"
    }
  },
  "/services/mobile-app-development/react-native-app-development/": {
    "hero": {
      "Cross-Platform": "/icons/services/mobile-app-development__react-native-app-development/hero-1.svg",
      "Reusable Code": "/icons/services/mobile-app-development__react-native-app-development/hero-2.svg",
      "Native Performance": "/icons/services/mobile-app-development__react-native-app-development/hero-3.svg",
      "Scalability": "/icons/services/mobile-app-development__react-native-app-development/hero-4.svg"
    },
    "cards": {
      "React Native Consulting and Architecture": "/icons/services/mobile-app-development__react-native-app-development/card-1.svg",
      "Custom React Native App Development": "/icons/services/mobile-app-development__react-native-app-development/card-2.svg",
      "React Native UX/UI Design": "/icons/services/mobile-app-development__react-native-app-development/card-3.svg",
      "Backend and API Integration": "/icons/services/mobile-app-development__react-native-app-development/card-4.svg",
      "Native Module and Device Integration": "/icons/services/mobile-app-development__react-native-app-development/card-5.svg",
      "React Native Migration and Modernization": "/icons/services/mobile-app-development__react-native-app-development/card-6.svg",
      "Testing, Deployment and Support": "/icons/services/mobile-app-development__react-native-app-development/card-7.svg"
    }
  },
  "/services/web-development/": {
    "hero": {
      "Responsive Design": "/icons/services/web-development/hero-1.svg",
      "Front-End": "/icons/services/web-development/hero-2.svg",
      "Back-End": "/icons/services/web-development/hero-3.svg",
      "Security": "/icons/services/web-development/hero-4.svg"
    },
    "cards": {
      "Custom Website Development": "/icons/services/web-development/card-1.svg",
      "Web Application Development": "/icons/services/web-development/card-2.svg",
      "Front-End Web Development": "/icons/services/web-development/card-3.svg",
      "Back-End Web Development": "/icons/services/web-development/card-4.svg",
      "Full-Stack Web Development": "/icons/services/web-development/card-5.svg",
      "CMS and WordPress Development": "/icons/services/web-development/card-6.svg",
      "Web Portal Development": "/icons/services/web-development/card-7.svg",
      "Website Modernization and Integration": "/icons/services/web-development/card-8.svg"
    }
  },
  "/services/web-development/back-end-development/": {
    "hero": {
      "Server Solutions": "/icons/services/web-development__back-end-development/hero-1.svg",
      "Data Architecture": "/icons/services/web-development__back-end-development/hero-2.svg",
      "API Connectivity": "/icons/services/web-development__back-end-development/hero-3.svg",
      "Secure Infrastructure": "/icons/services/web-development__back-end-development/hero-4.svg"
    },
    "cards": {
      "Custom Backend Development": "/icons/services/web-development__back-end-development/card-1.svg",
      "Web & Mobile Application Backends": "/icons/services/web-development__back-end-development/card-2.svg",
      "API Development & Integration": "/icons/services/web-development__back-end-development/card-3.svg",
      "Database Design & Integration": "/icons/services/web-development__back-end-development/card-4.svg",
      "Cloud Backend Development": "/icons/services/web-development__back-end-development/card-5.svg",
      "Backend Modernization & Refactoring": "/icons/services/web-development__back-end-development/card-6.svg",
      "Backend Performance & Security Optimization": "/icons/services/web-development__back-end-development/card-7.svg"
    }
  },
  "/services/web-development/front-end-web-development/": {
    "hero": {
      "UI Engineering": "/icons/services/web-development__front-end-web-development/hero-1.svg",
      "Mobile Responsive": "/icons/services/web-development__front-end-web-development/hero-2.svg",
      "Component Systems": "/icons/services/web-development__front-end-web-development/hero-3.svg",
      "Performance Optimization": "/icons/services/web-development__front-end-web-development/hero-4.svg"
    },
    "cards": {
      "Custom Front-End Development": "/icons/services/web-development__front-end-web-development/card-1.svg",
      "Web Application Development": "/icons/services/web-development__front-end-web-development/card-2.svg",
      "React & Next.js Development": "/icons/services/web-development__front-end-web-development/card-3.svg",
      "Angular & Vue.js Development": "/icons/services/web-development__front-end-web-development/card-4.svg",
      "Frontend Modernization": "/icons/services/web-development__front-end-web-development/card-5.svg",
      "Performance Optimization": "/icons/services/web-development__front-end-web-development/card-6.svg",
      "API & Backend Integration": "/icons/services/web-development__front-end-web-development/card-7.svg"
    }
  },
  "/services/web-development/web-application-development/": {
    "hero": {
      "Custom Solutions": "/icons/services/web-development__web-application-development/hero-1.svg",
      "Architecture": "/icons/services/web-development__web-application-development/hero-2.svg",
      "Scalable Systems": "/icons/services/web-development__web-application-development/hero-3.svg",
      "Cloud Ready": "/icons/services/web-development__web-application-development/hero-4.svg"
    },
    "cards": {
      "Custom Web Application Development": "/icons/services/web-development__web-application-development/card-1.svg",
      "Enterprise Web Application Development": "/icons/services/web-development__web-application-development/card-2.svg",
      "Web Portal Development": "/icons/services/web-development__web-application-development/card-3.svg",
      "Customer-Facing Web Applications": "/icons/services/web-development__web-application-development/card-4.svg",
      "Progressive Web App Development": "/icons/services/web-development__web-application-development/card-5.svg",
      "Web App Modernization & Integration": "/icons/services/web-development__web-application-development/card-6.svg",
      "Web Application Support & Maintenance": "/icons/services/web-development__web-application-development/card-7.svg"
    }
  },
  "/services/web-development/wordpress-development/": {
    "hero": {
      "Theme Engineering": "/icons/services/web-development__wordpress-development/hero-1.svg",
      "Plugin Solutions": "/icons/services/web-development__wordpress-development/hero-2.svg",
      "Content Management": "/icons/services/web-development__wordpress-development/hero-3.svg",
      "Site Optimization": "/icons/services/web-development__wordpress-development/hero-4.svg"
    },
    "cards": {
      "Custom WordPress Website Development": "/icons/services/web-development__wordpress-development/card-1.svg",
      "Custom Theme & Gutenberg Development": "/icons/services/web-development__wordpress-development/card-2.svg",
      "Custom Plugin Development": "/icons/services/web-development__wordpress-development/card-3.svg",
      "WordPress API & Third-Party Integrations": "/icons/services/web-development__wordpress-development/card-4.svg",
      "WordPress Migration & Modernization": "/icons/services/web-development__wordpress-development/card-5.svg",
      "WordPress Performance & Security Optimization": "/icons/services/web-development__wordpress-development/card-6.svg",
      "WordPress Maintenance & Support": "/icons/services/web-development__wordpress-development/card-7.svg"
    }
  }
};
