import { ProjectData } from '@grapesjs/studio-sdk';

export const contactContent: ProjectData = {
  "dataSources": [],
  "assets": [],
  "styles": [
    {
      "selectors": [
        "contact-hero"
      ],
      "style": {
        "background": "#0f172a",
        "color": "#ffffff",
        "padding": "64px 24px",
        "text-align": "center"
      }
    },
    {
      "selectors": [],
      "selectorsAdd": ".contact-hero h1",
      "style": {
        "font-size": "2.5rem",
        "margin": "0 0 12px",
        "font-family": "Arial, Helvetica, sans-serif"
      }
    },
    {
      "selectors": [],
      "selectorsAdd": ".contact-hero p",
      "style": {
        "font-size": "1.125rem",
        "color": "#cbd5e1",
        "max-width": "640px",
        "margin": "0 auto",
        "font-family": "Arial, Helvetica, sans-serif"
      }
    },
    {
      "selectors": [
        "contact-section"
      ],
      "style": {
        "padding": "56px 24px",
        "max-width": "960px",
        "margin": "0 auto",
        "font-family": "Arial, Helvetica, sans-serif"
      }
    },
    {
      "selectors": [],
      "selectorsAdd": ".contact-section h2",
      "style": {
        "font-size": "2rem",
        "color": "#0f172a",
        "margin": "0 0 16px"
      }
    },
    {
      "selectors": [],
      "selectorsAdd": ".contact-section p",
      "style": {
        "font-size": "1rem",
        "line-height": "1.7",
        "color": "#334155",
        "margin": "0 0 12px"
      }
    },
    {
      "selectors": [
        "contact-info-grid"
      ],
      "style": {
        "display": "flex",
        "gap": "24px",
        "flex-wrap": "wrap",
        "margin-top": "24px"
      }
    },
    {
      "selectors": [
        "contact-info-card"
      ],
      "style": {
        "flex": "1 1 240px",
        "background": "#f8fafc",
        "border": "1px solid #e2e8f0",
        "border-radius": "8px",
        "padding": "24px"
      }
    },
    {
      "selectors": [],
      "selectorsAdd": ".contact-info-card h3",
      "style": {
        "margin": "0 0 8px",
        "color": "#0f172a",
        "font-size": "1.25rem",
        "font-family": "Arial, Helvetica, sans-serif"
      }
    },
    {
      "selectors": [],
      "selectorsAdd": ".contact-info-card p",
      "style": {
        "margin": "0",
        "color": "#475569",
        "font-size": "0.95rem",
        "line-height": "1.6",
        "font-family": "Arial, Helvetica, sans-serif"
      }
    },
    {
      "selectors": [
        "contact-cta"
      ],
      "style": {
        "background": "#2563eb",
        "color": "#ffffff",
        "text-align": "center",
        "padding": "56px 24px"
      }
    },
    {
      "selectors": [],
      "selectorsAdd": ".contact-cta h2",
      "style": {
        "margin": "0 0 12px",
        "font-size": "1.75rem",
        "font-family": "Arial, Helvetica, sans-serif"
      }
    },
    {
      "selectors": [],
      "selectorsAdd": ".contact-cta p",
      "style": {
        "margin": "0",
        "color": "#dbeafe",
        "font-size": "1rem",
        "font-family": "Arial, Helvetica, sans-serif"
      }
    }
  ],
  "pages": [
    {
      "frames": [
        {
          "component": {
            "type": "wrapper",
            "components": [
              {
                "tagName": "section",
                "classes": [
                  "contact-hero"
                ],
                "components": [
                  {
                    "type": "heading",
                    "components": [
                      {
                        "type": "textnode",
                        "content": "Contato"
                      }
                    ]
                  },
                  {
                    "tagName": "p",
                    "type": "text",
                    "components": [
                      {
                        "type": "textnode",
                        "content": "Estamos sempre disponíveis para ajudar. Entre em contato com a gente pelos canais abaixo."
                      }
                    ]
                  }
                ]
              },
              {
                "tagName": "section",
                "classes": [
                  "contact-section"
                ],
                "components": [
                  {
                    "tagName": "h2",
                    "type": "heading",
                    "components": [
                      {
                        "type": "textnode",
                        "content": "Informações de Contato"
                      }
                    ]
                  },
                  {
                    "classes": [
                      "contact-info-grid"
                    ],
                    "components": [
                      {
                        "classes": [
                          "contact-info-card"
                        ],
                        "components": [
                          {
                            "tagName": "h3",
                            "type": "heading",
                            "components": [
                              {
                                "type": "textnode",
                                "content": "Endereço"
                              }
                            ]
                          },
                          {
                            "tagName": "p",
                            "type": "text",
                            "components": [
                              {
                                "type": "textnode",
                                "content": "Rua Exemplo, 123 - Centro, Sua Cidade - UF, 00000-000"
                              }
                            ]
                          }
                        ]
                      },
                      {
                        "classes": [
                          "contact-info-card"
                        ],
                        "components": [
                          {
                            "tagName": "h3",
                            "type": "heading",
                            "components": [
                              {
                                "type": "textnode",
                                "content": "Telefone"
                              }
                            ]
                          },
                          {
                            "tagName": "p",
                            "type": "text",
                            "components": [
                              {
                                "type": "textnode",
                                "content": "(00) 00000-0000"
                              }
                            ]
                          }
                        ]
                      },
                      {
                        "classes": [
                          "contact-info-card"
                        ],
                        "components": [
                          {
                            "tagName": "h3",
                            "type": "heading",
                            "components": [
                              {
                                "type": "textnode",
                                "content": "E-mail"
                              }
                            ]
                          },
                          {
                            "tagName": "p",
                            "type": "text",
                            "components": [
                              {
                                "type": "textnode",
                                "content": "contato@seuestabelecimento.com.br"
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                "tagName": "section",
                "classes": [
                  "contact-cta"
                ],
                "components": [
                  {
                    "tagName": "h2",
                    "type": "heading",
                    "components": [
                      {
                        "type": "textnode",
                        "content": "Siga-nos nas redes sociais"
                      }
                    ]
                  },
                  {
                    "tagName": "p",
                    "type": "text",
                    "components": [
                      {
                        "type": "textnode",
                        "content": "Acompanhe nossas novidades, promoções e lançamentos em nossas redes sociais."
                      }
                    ]
                  }
                ]
              }
            ],
            "head": {
              "type": "head"
            },
            "docEl": {
              "tagName": "html"
            }
          },
          "id": "3U8YWq0cXEoE3D53",
          "minHeight": "500px"
        }
      ],
      "type": "main",
      "id": "ny0ade1DpiDcW3J6",
      "name": "Contato",
      "settings": {
        "title": "Contato"
      }
    }
  ],
  "symbols": [],
  "custom": {
    "projectType": "web",
    "id": ""
  }
};
