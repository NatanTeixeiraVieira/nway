import { ProjectData } from '@grapesjs/studio-sdk';

export const faqContent: ProjectData = {
  "dataSources": [],
  "assets": [],
  "styles": [
    {
      "selectors": [
        "faq-hero"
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
      "selectorsAdd": ".faq-hero h1",
      "style": {
        "font-size": "2.5rem",
        "margin": "0 0 12px",
        "font-family": "Arial, Helvetica, sans-serif"
      }
    },
    {
      "selectors": [],
      "selectorsAdd": ".faq-hero p",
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
        "faq-section"
      ],
      "style": {
        "padding": "56px 24px",
        "max-width": "800px",
        "margin": "0 auto",
        "font-family": "Arial, Helvetica, sans-serif"
      }
    },
    {
      "selectors": [],
      "selectorsAdd": ".faq-section [data-type-role=\"accordion-group\"]",
      "style": {
        "display": "flex",
        "flex-direction": "column",
        "gap": "12px"
      }
    },
    {
      "selectors": [
        "gjs-plg-accordion"
      ],
      "style": {
        "border": "1px solid #e2e8f0",
        "border-radius": "8px",
        "padding": "4px 20px",
        "background": "#f8fafc",
        "font-family": "Arial, Helvetica, sans-serif"
      }
    },
    {
      "selectors": [
        "faq-question-text"
      ],
      "style": {
        "font-size": "1.05rem",
        "font-weight": "bold",
        "color": "#0f172a"
      }
    },
    {
      "selectors": [
        "gjs-plg-accordion-header",
        "faq-header-row"
      ],
      "style": {
        "padding": "16px 0"
      }
    },
    {
      "selectors": [],
      "selectorsAdd": ".gjs-plg-accordion-content p",
      "style": {
        "margin": "0 0 16px",
        "color": "#475569",
        "font-size": "0.95rem",
        "line-height": "1.7"
      }
    },
    {
      "selectors": [
        "gjs-plg-accordion-marker",
        "faq-marker"
      ],
      "style": {
        "color": "#475569"
      }
    },
    {
      "selectors": [
        "faq-cta"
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
      "selectorsAdd": ".faq-cta h2",
      "style": {
        "margin": "0 0 12px",
        "font-size": "1.75rem",
        "font-family": "Arial, Helvetica, sans-serif"
      }
    },
    {
      "selectors": [],
      "selectorsAdd": ".faq-cta p",
      "style": {
        "margin": "0",
        "color": "#dbeafe",
        "font-size": "1rem",
        "font-family": "Arial, Helvetica, sans-serif"
      }
    },
    {
      "selectors": [
        "gjs-plg-accordion-marker"
      ],
      "style": {
        "min-width": "24px",
        "width": "24px",
        "height": "24px",
        "transition": "transform 0.2s ease-in-out"
      },
      "group": "cmp:accordion-marker"
    },
    {
      "selectors": [
        "gjs-plg-accordion-marker-open"
      ],
      "style": {
        "transform": "rotateZ(180deg)"
      },
      "group": "cmp:accordion-marker"
    },
    {
      "selectors": [],
      "selectorsAdd": "summary",
      "style": {
        "list-style": "none"
      },
      "group": "cmp:accordion-header"
    },
    {
      "selectors": [
        "gjs-plg-accordion-header"
      ],
      "style": {
        "cursor": "pointer",
        "display": "flex",
        "align-items": "center",
        "justify-content": "space-between",
        "gap": "1rem"
      },
      "group": "cmp:accordion-header"
    },
    {
      "selectors": [
        "gjs-plg-accordion"
      ],
      "style": {
        "opacity": "0",
        "block-size": "0",
        "overflow": "hidden",
        "transform": "translateY(-5px)",
        "transition-property": "opacity, transform, block-size, content-visibility",
        "transition-behavior": "normal, normal, normal, allow-discrete",
        "transition-timing-function": "ease-in-out",
        "transition-duration": "0.2s"
      },
      "state": ":details-content",
      "group": "cmp:accordion"
    },
    {
      "selectors": [],
      "selectorsAdd": ".gjs-plg-accordion[open]::details-content",
      "style": {
        "opacity": "1",
        "transform": "translateY(0)",
        "block-size": "auto"
      },
      "group": "cmp:accordion"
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
                  "faq-hero"
                ],
                "components": [
                  {
                    "type": "heading",
                    "components": [
                      {
                        "type": "textnode",
                        "content": "Perguntas Frequentes"
                      }
                    ]
                  },
                  {
                    "tagName": "p",
                    "type": "text",
                    "components": [
                      {
                        "type": "textnode",
                        "content": "Tire suas principais dúvidas sobre nossos produtos, pedidos e entregas."
                      }
                    ]
                  }
                ]
              },
              {
                "tagName": "section",
                "classes": [
                  "faq-section"
                ],
                "components": [
                  {
                    "type": "accordion-group",
                    "attributes": {
                      "data-type-role": "accordion-group",
                      "id": "iqsi"
                    },
                    "components": [
                      {
                        "type": "accordion",
                        "classes": [
                          "gjs-plg-accordion"
                        ],
                        "attributes": {
                          "data-type-role": "accordion",
                          "open": true,
                          "id": "iwkte"
                        },
                        "components": [
                          {
                            "type": "accordion-header",
                            "classes": [
                              "gjs-plg-accordion-header",
                              "faq-header-row"
                            ],
                            "attributes": {
                              "data-type-role": "accordion-header"
                            },
                            "components": [
                              {
                                "type": "text",
                                "classes": [
                                  "faq-question-text"
                                ],
                                "components": [
                                  {
                                    "type": "textnode",
                                    "content": "Qual o prazo de entrega?"
                                  }
                                ]
                              },
                              {
                                "type": "accordion-marker",
                                "classes": [
                                  "gjs-plg-accordion-marker",
                                  "faq-marker"
                                ],
                                "attributes": {
                                  "data-type-role": "accordion-marker"
                                },
                                "components": [
                                  {
                                    "type": "svg",
                                    "resizable": {
                                      "ratioDefault": true
                                    },
                                    "layerable": false,
                                    "attributes": {
                                      "xmlns": "http://www.w3.org/2000/svg",
                                      "viewBox": "0 0 24 24"
                                    },
                                    "components": [
                                      {
                                        "tagName": "path",
                                        "type": "svg-in",
                                        "resizable": {
                                          "ratioDefault": true
                                        },
                                        "attributes": {
                                          "d": "m7.4 8.6 4.6 4.6 4.6-4.6L18 10l-6 6-6-6 1.4-1.4Z"
                                        }
                                      }
                                    ]
                                  }
                                ],
                                "onActive": ""
                              }
                            ]
                          },
                          {
                            "type": "accordion-content",
                            "classes": [
                              "gjs-plg-accordion-content"
                            ],
                            "attributes": {
                              "data-type-role": "accordion-content"
                            },
                            "components": [
                              {
                                "tagName": "p",
                                "type": "text",
                                "components": [
                                  {
                                    "type": "textnode",
                                    "content": "O prazo de entrega varia de acordo com a sua localização e é informado no momento da finalização do pedido."
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        "type": "accordion",
                        "classes": [
                          "gjs-plg-accordion"
                        ],
                        "attributes": {
                          "data-type-role": "accordion",
                          "id": "ilzqo"
                        },
                        "components": [
                          {
                            "type": "accordion-header",
                            "classes": [
                              "gjs-plg-accordion-header",
                              "faq-header-row"
                            ],
                            "attributes": {
                              "data-type-role": "accordion-header"
                            },
                            "components": [
                              {
                                "type": "text",
                                "classes": [
                                  "faq-question-text"
                                ],
                                "components": [
                                  {
                                    "type": "textnode",
                                    "content": "Quais formas de pagamento são aceitas?"
                                  }
                                ]
                              },
                              {
                                "type": "accordion-marker",
                                "classes": [
                                  "gjs-plg-accordion-marker",
                                  "faq-marker"
                                ],
                                "attributes": {
                                  "data-type-role": "accordion-marker"
                                },
                                "components": [
                                  {
                                    "type": "svg",
                                    "resizable": {
                                      "ratioDefault": true
                                    },
                                    "layerable": false,
                                    "attributes": {
                                      "xmlns": "http://www.w3.org/2000/svg",
                                      "viewBox": "0 0 24 24"
                                    },
                                    "components": [
                                      {
                                        "tagName": "path",
                                        "type": "svg-in",
                                        "resizable": {
                                          "ratioDefault": true
                                        },
                                        "attributes": {
                                          "d": "m7.4 8.6 4.6 4.6 4.6-4.6L18 10l-6 6-6-6 1.4-1.4Z"
                                        }
                                      }
                                    ]
                                  }
                                ],
                                "onActive": ""
                              }
                            ]
                          },
                          {
                            "type": "accordion-content",
                            "classes": [
                              "gjs-plg-accordion-content"
                            ],
                            "attributes": {
                              "data-type-role": "accordion-content"
                            },
                            "components": [
                              {
                                "tagName": "p",
                                "type": "text",
                                "components": [
                                  {
                                    "type": "textnode",
                                    "content": "Aceitamos cartão de crédito, cartão de débito, Pix e dinheiro na entrega, dependendo da disponibilidade do estabelecimento."
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        "type": "accordion",
                        "classes": [
                          "gjs-plg-accordion"
                        ],
                        "attributes": {
                          "data-type-role": "accordion",
                          "id": "izm9p"
                        },
                        "components": [
                          {
                            "type": "accordion-header",
                            "classes": [
                              "gjs-plg-accordion-header",
                              "faq-header-row"
                            ],
                            "attributes": {
                              "data-type-role": "accordion-header"
                            },
                            "components": [
                              {
                                "type": "text",
                                "classes": [
                                  "faq-question-text"
                                ],
                                "components": [
                                  {
                                    "type": "textnode",
                                    "content": "Como faço para acompanhar meu pedido?"
                                  }
                                ]
                              },
                              {
                                "type": "accordion-marker",
                                "classes": [
                                  "gjs-plg-accordion-marker",
                                  "faq-marker"
                                ],
                                "attributes": {
                                  "data-type-role": "accordion-marker"
                                },
                                "components": [
                                  {
                                    "type": "svg",
                                    "resizable": {
                                      "ratioDefault": true
                                    },
                                    "layerable": false,
                                    "attributes": {
                                      "xmlns": "http://www.w3.org/2000/svg",
                                      "viewBox": "0 0 24 24"
                                    },
                                    "components": [
                                      {
                                        "tagName": "path",
                                        "type": "svg-in",
                                        "resizable": {
                                          "ratioDefault": true
                                        },
                                        "attributes": {
                                          "d": "m7.4 8.6 4.6 4.6 4.6-4.6L18 10l-6 6-6-6 1.4-1.4Z"
                                        }
                                      }
                                    ]
                                  }
                                ],
                                "onActive": ""
                              }
                            ]
                          },
                          {
                            "type": "accordion-content",
                            "classes": [
                              "gjs-plg-accordion-content"
                            ],
                            "attributes": {
                              "data-type-role": "accordion-content"
                            },
                            "components": [
                              {
                                "tagName": "p",
                                "type": "text",
                                "components": [
                                  {
                                    "type": "textnode",
                                    "content": "Você pode acompanhar o status do seu pedido diretamente na área \"Meus Pedidos\" após finalizar a compra."
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        "type": "accordion",
                        "classes": [
                          "gjs-plg-accordion"
                        ],
                        "attributes": {
                          "data-type-role": "accordion",
                          "id": "i75fc"
                        },
                        "components": [
                          {
                            "type": "accordion-header",
                            "classes": [
                              "gjs-plg-accordion-header",
                              "faq-header-row"
                            ],
                            "attributes": {
                              "data-type-role": "accordion-header"
                            },
                            "components": [
                              {
                                "type": "text",
                                "classes": [
                                  "faq-question-text"
                                ],
                                "components": [
                                  {
                                    "type": "textnode",
                                    "content": "É possível cancelar um pedido?"
                                  }
                                ]
                              },
                              {
                                "type": "accordion-marker",
                                "classes": [
                                  "gjs-plg-accordion-marker",
                                  "faq-marker"
                                ],
                                "attributes": {
                                  "data-type-role": "accordion-marker"
                                },
                                "components": [
                                  {
                                    "type": "svg",
                                    "resizable": {
                                      "ratioDefault": true
                                    },
                                    "layerable": false,
                                    "attributes": {
                                      "xmlns": "http://www.w3.org/2000/svg",
                                      "viewBox": "0 0 24 24"
                                    },
                                    "components": [
                                      {
                                        "tagName": "path",
                                        "type": "svg-in",
                                        "resizable": {
                                          "ratioDefault": true
                                        },
                                        "attributes": {
                                          "d": "m7.4 8.6 4.6 4.6 4.6-4.6L18 10l-6 6-6-6 1.4-1.4Z"
                                        }
                                      }
                                    ]
                                  }
                                ],
                                "onActive": ""
                              }
                            ]
                          },
                          {
                            "type": "accordion-content",
                            "classes": [
                              "gjs-plg-accordion-content"
                            ],
                            "attributes": {
                              "data-type-role": "accordion-content"
                            },
                            "components": [
                              {
                                "tagName": "p",
                                "type": "text",
                                "components": [
                                  {
                                    "type": "textnode",
                                    "content": "Sim, pedidos podem ser cancelados enquanto ainda não tiverem sido preparados. Consulte nossa política de cancelamento para mais detalhes."
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        "type": "accordion",
                        "classes": [
                          "gjs-plg-accordion"
                        ],
                        "attributes": {
                          "data-type-role": "accordion",
                          "id": "i84px"
                        },
                        "components": [
                          {
                            "type": "accordion-header",
                            "classes": [
                              "gjs-plg-accordion-header",
                              "faq-header-row"
                            ],
                            "attributes": {
                              "data-type-role": "accordion-header"
                            },
                            "components": [
                              {
                                "type": "text",
                                "classes": [
                                  "faq-question-text"
                                ],
                                "components": [
                                  {
                                    "type": "textnode",
                                    "content": "Vocês entregam em toda a região?"
                                  }
                                ]
                              },
                              {
                                "type": "accordion-marker",
                                "classes": [
                                  "gjs-plg-accordion-marker",
                                  "faq-marker"
                                ],
                                "attributes": {
                                  "data-type-role": "accordion-marker"
                                },
                                "components": [
                                  {
                                    "type": "svg",
                                    "resizable": {
                                      "ratioDefault": true
                                    },
                                    "layerable": false,
                                    "attributes": {
                                      "xmlns": "http://www.w3.org/2000/svg",
                                      "viewBox": "0 0 24 24"
                                    },
                                    "components": [
                                      {
                                        "tagName": "path",
                                        "type": "svg-in",
                                        "resizable": {
                                          "ratioDefault": true
                                        },
                                        "attributes": {
                                          "d": "m7.4 8.6 4.6 4.6 4.6-4.6L18 10l-6 6-6-6 1.4-1.4Z"
                                        }
                                      }
                                    ]
                                  }
                                ],
                                "onActive": ""
                              }
                            ]
                          },
                          {
                            "type": "accordion-content",
                            "classes": [
                              "gjs-plg-accordion-content"
                            ],
                            "attributes": {
                              "data-type-role": "accordion-content"
                            },
                            "components": [
                              {
                                "tagName": "p",
                                "type": "text",
                                "components": [
                                  {
                                    "type": "textnode",
                                    "content": "A área de entrega é definida por um raio de distância a partir do nosso endereço. Informe seu endereço para verificar a disponibilidade."
                                  }
                                ]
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
                  "faq-cta"
                ],
                "components": [
                  {
                    "tagName": "h2",
                    "type": "heading",
                    "components": [
                      {
                        "type": "textnode",
                        "content": "Ainda com dúvidas?"
                      }
                    ]
                  },
                  {
                    "tagName": "p",
                    "type": "text",
                    "components": [
                      {
                        "type": "textnode",
                        "content": "Entre em contato com a gente, teremos prazer em ajudar."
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
          "id": "FNFgEGyUEJDFSgss",
          "minHeight": "500px"
        }
      ],
      "type": "main",
      "id": "vVHxLbgHbUXrbuNI",
      "name": "Perguntas Frequentes",
      "settings": {
        "title": "Perguntas Frequentes"
      }
    }
  ],
  "symbols": [],
  "custom": {
    "projectType": "web",
    "id": ""
  }
};
