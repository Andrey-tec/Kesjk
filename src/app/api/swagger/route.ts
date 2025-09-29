import { NextResponse } from 'next/server';

export async function GET() {
  const openapi = {
    openapi: '3.0.3',
    info: {
      title: 'Users API',
      version: '1.0.0',
      description: 'CRUD для таблицы users (Supabase)'
    },
    servers: [
      { url: '/' }
    ],
    paths: {
      '/api/users': {
        get: {
          summary: 'Получить все записи',
          tags: ['users'],
          responses: {
            '200': {
              description: 'Список пользователей',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      users: {
                        type: 'array',
                        items: { $ref: '#/components/schemas/User' }
                      }
                    }
                  }
                }
              }
            }
          }
        },
        post: {
          summary: 'Добавить запись',
          tags: ['users'],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/UserCreate' }
              }
            }
          },
          responses: {
            '201': {
              description: 'Создано',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      user: { $ref: '#/components/schemas/User' }
                    }
                  }
                }
              }
            }
          }
        }
      },
      '/api/users/{id}': {
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' }
          }
        ],
        get: {
          summary: 'Получить запись по id',
          tags: ['users'],
          responses: {
            '200': {
              description: 'Пользователь',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: { user: { $ref: '#/components/schemas/User' } }
                  }
                }
              }
            },
            '404': { description: 'Не найдено' }
          }
        },
        put: {
          summary: 'Обновить запись',
          tags: ['users'],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/UserUpdate' }
              }
            }
          },
          responses: {
            '200': {
              description: 'Обновлено',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: { user: { $ref: '#/components/schemas/User' } }
                  }
                }
              }
            },
            '404': { description: 'Не найдено' }
          }
        },
        delete: {
          summary: 'Удалить запись',
          tags: ['users'],
          responses: {
            '200': {
              description: 'Удалено',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: { success: { type: 'boolean' } }
                  }
                }
              }
            },
            '404': { description: 'Не найдено' }
          }
        }
      }
    },
    components: {
      schemas: {
        User: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            name: { type: 'string' },
            email: { type: 'string', format: 'email' },
            telephone: { type: 'string', nullable: true },
            created_at: { type: 'string', format: 'date-time' }
          },
          required: ['id', 'name', 'email']
        },
        UserCreate: {
          type: 'object',
          properties: {
            name: { type: 'string' },
            email: { type: 'string', format: 'email' },
            telephone: { type: 'string', nullable: true }
          },
          required: ['name', 'email']
        },
        UserUpdate: {
          type: 'object',
          properties: {
            name: { type: 'string' },
            email: { type: 'string', format: 'email' },
            telephone: { type: 'string', nullable: true }
          }
        }
      }
    }
  } as const;

  return NextResponse.json(openapi);
}



