import { ProjectData } from '@grapesjs/studio-sdk';

export const aboutUsContent: ProjectData = {
  "dataSources": [],
  "assets": [],
  "styles": [
    {
      "selectors": [
        "about-hero"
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
      "selectorsAdd": ".about-hero h1",
      "style": {
        "font-size": "2.5rem",
        "margin": "0 0 12px",
        "font-family": "Arial, Helvetica, sans-serif"
      }
    },
    {
      "selectors": [],
      "selectorsAdd": ".about-hero p",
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
        "about-section"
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
      "selectorsAdd": ".about-section h2",
      "style": {
        "font-size": "2rem",
        "color": "#0f172a",
        "margin": "0 0 16px"
      }
    },
    {
      "selectors": [],
      "selectorsAdd": ".about-section p",
      "style": {
        "font-size": "1rem",
        "line-height": "1.7",
        "color": "#334155",
        "margin": "0 0 12px"
      }
    },
    {
      "selectors": [
        "about-values-grid"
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
        "about-value-card"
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
      "selectorsAdd": ".about-value-card h3",
      "style": {
        "margin": "0 0 8px",
        "color": "#0f172a",
        "font-size": "1.25rem",
        "font-family": "Arial, Helvetica, sans-serif"
      }
    },
    {
      "selectors": [],
      "selectorsAdd": ".about-value-card p",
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
        "about-cta"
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
      "selectorsAdd": ".about-cta h2",
      "style": {
        "margin": "0 0 12px",
        "font-size": "1.75rem",
        "font-family": "Arial, Helvetica, sans-serif"
      }
    },
    {
      "selectors": [],
      "selectorsAdd": ".about-cta p",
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
                  "about-hero"
                ],
                "components": [
                  {
                    "type": "heading",
                    "components": [
                      {
                        "type": "textnode",
                        "content": "Sobre Nós"
                      }
                    ]
                  },
                  {
                    "tagName": "p",
                    "type": "text",
                    "components": [
                      {
                        "type": "textnode",
                        "content": "Conheça a história, os valores e as pessoas por trás do [Nome do Estabelecimento]."
                      }
                    ]
                  }
                ]
              },
              {
                "tagName": "section",
                "classes": [
                  "about-section"
                ],
                "components": [
                  {
                    "tagName": "h2",
                    "type": "heading",
                    "components": [
                      {
                        "type": "textnode",
                        "content": "Nossa História"
                      }
                    ]
                  },
                  {
                    "tagName": "p",
                    "type": "text",
                    "components": [
                      {
                        "type": "textnode",
                        "content": "Fundado com o propósito de oferecer produtos e atendimento de qualidade, o [Nome do Estabelecimento] nasceu do sonho de transformar simples pedidos em experiências memoráveis. Ao longo dos anos, crescemos ao lado da nossa comunidade, sempre buscando aprimorar cada detalhe do que fazemos."
                      }
                    ]
                  },
                  {
                    "tagName": "p",
                    "type": "text",
                    "components": [
                      {
                        "type": "textnode",
                        "content": "Hoje, seguimos comprometidos com os mesmos valores que nos trouxeram até aqui: dedicação, transparência e amor pelo que fazemos."
                      }
                    ]
                  }
                ]
              },
              {
                "tagName": "section",
                "classes": [
                  "about-section"
                ],
                "components": [
                  {
                    "tagName": "h2",
                    "type": "heading",
                    "components": [
                      {
                        "type": "textnode",
                        "content": "Nossa Missão e Valores"
                      }
                    ]
                  },
                  {
                    "classes": [
                      "about-values-grid"
                    ],
                    "components": [
                      {
                        "classes": [
                          "about-value-card"
                        ],
                        "components": [
                          {
                            "tagName": "h3",
                            "type": "heading",
                            "components": [
                              {
                                "type": "textnode",
                                "content": "Qualidade"
                              }
                            ]
                          },
                          {
                            "tagName": "p",
                            "type": "text",
                            "components": [
                              {
                                "type": "textnode",
                                "content": "Selecionamos cuidadosamente cada produto e processo para garantir a melhor experiência para você."
                              }
                            ]
                          }
                        ]
                      },
                      {
                        "classes": [
                          "about-value-card"
                        ],
                        "components": [
                          {
                            "tagName": "h3",
                            "type": "heading",
                            "components": [
                              {
                                "type": "textnode",
                                "content": "Atendimento"
                              }
                            ]
                          },
                          {
                            "tagName": "p",
                            "type": "text",
                            "components": [
                              {
                                "type": "textnode",
                                "content": "Prezamos por um atendimento próximo, atencioso e humano em cada contato com nossos clientes."
                              }
                            ]
                          }
                        ]
                      },
                      {
                        "classes": [
                          "about-value-card"
                        ],
                        "components": [
                          {
                            "tagName": "h3",
                            "type": "heading",
                            "components": [
                              {
                                "type": "textnode",
                                "content": "Compromisso"
                              }
                            ]
                          },
                          {
                            "tagName": "p",
                            "type": "text",
                            "components": [
                              {
                                "type": "textnode",
                                "content": "Cumprimos o que prometemos, com responsabilidade e respeito em cada pedido entregue."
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
                  "about-cta"
                ],
                "components": [
                  {
                    "tagName": "h2",
                    "type": "heading",
                    "components": [
                      {
                        "type": "textnode",
                        "content": "Venha nos conhecer!"
                      }
                    ]
                  },
                  {
                    "tagName": "p",
                    "type": "text",
                    "components": [
                      {
                        "type": "textnode",
                        "content": "Estamos sempre prontos para atender você da melhor forma. Faça seu pedido e sinta a diferença."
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
          "id": "7017krIAXxQTmXsO",
          "minHeight": "500px"
        }
      ],
      "type": "main",
      "id": "pkMQkEQotoPXCbdQ",
      "name": "Sobre Nós",
      "settings": {
        "title": "Sobre Nós"
      }
    }
  ],
  "symbols": [],
  "custom": {
    "projectType": "web",
    "id": ""
  }
};
