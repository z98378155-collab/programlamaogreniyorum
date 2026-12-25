import React, { useMemo, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  KeyRound,
  Play,
  Plus,
  RotateCcw,
  Send,
  Trash2,
} from 'lucide-react';
import { toast } from 'sonner';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

interface HeaderRow {
  id: string;
  key: string;
  value: string;
  enabled: boolean;
}

interface MockUser {
  id: number;
  fullName: string;
  email: string;
  role: 'FullStackEngineer' | 'AppSecEngineer' | 'TechLead' | 'Admin' | 'QA';
  department: string;
  active: boolean;
}

interface MockOrder {
  id: number;
  orderNo: string;
  customerId: number;
  totalAmount: number;
  currency: 'TRY';
  status: 'Pending' | 'Paid' | 'Shipped' | 'Cancelled';
  createdAt: string;
}

interface ApiResponse {
  status: number;
  statusText: string;
  durationMs: number;
  sizeBytes: number;
  headers: Record<string, string>;
  body: unknown;
  timestamp: string;
}

interface HistoryItem {
  id: string;
  method: HttpMethod;
  path: string;
  status: number;
  durationMs: number;
  headers: HeaderRow[];
  body: string;
  timestamp: string;
}

interface ApiPreset {
  id: string;
  label: string;
  method: HttpMethod;
  path: string;
  description: string;
  headers: { key: string; value: string }[];
  body: string;
}

const DEMO_JWT =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c3JfMTAxIiwibmFtZSI6IlplaHJhIERlbWlyIiwicm9sZSI6IkFkbWluIiwiaXNzIjoia29kYXRvbHllc2kuYXBpIiwiZXhwIjoxODkzNDU2MDAwfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';

const INITIAL_USERS: MockUser[] = [
  {
    id: 1,
    fullName: 'Zehra Demir',
    email: 'zehra.demir@kurumsal.io',
    role: 'Admin',
    department: 'Full Stack & AppSec',
    active: true,
  },
  {
    id: 2,
    fullName: 'Mert Kaya',
    email: 'mert.kaya@kurumsal.io',
    role: 'FullStackEngineer',
    department: 'Next.js & Node API',
    active: true,
  },
  {
    id: 3,
    fullName: 'Elif Yılmaz',
    email: 'elif.yilmaz@kurumsal.io',
    role: 'AppSecEngineer',
    department: 'Güvenlik & Docker Altyapısı',
    active: true,
  },
];

const INITIAL_ORDERS: MockOrder[] = [
  {
    id: 101,
    orderNo: 'ORD-2026-0101',
    customerId: 1,
    totalAmount: 14850,
    currency: 'TRY',
    status: 'Paid',
    createdAt: '2026-04-12T09:15:00Z',
  },
  {
    id: 102,
    orderNo: 'ORD-2026-0102',
    customerId: 2,
    totalAmount: 6420,
    currency: 'TRY',
    status: 'Pending',
    createdAt: '2026-04-13T14:40:00Z',
  },
];

const API_PRESETS: ApiPreset[] = [
  {
    id: 'get-users',
    label: 'Kullanıcıları Listele',
    method: 'GET',
    path: '/api/v1/users',
    description: '200 OK · Tüm aktif kurumsal kullanıcıları döndürür.',
    headers: [{ key: 'Accept', value: 'application/json' }],
    body: '',
  },
  {
    id: 'post-user',
    label: 'Yeni Kullanıcı Oluştur',
    method: 'POST',
    path: '/api/v1/users',
    description: '201 Created · Veritabanına yeni kullanıcı ekler.',
    headers: [
      { key: 'Content-Type', value: 'application/json' },
      { key: 'Accept', value: 'application/json' },
    ],
    body: JSON.stringify(
      {
        fullName: 'Selin Arslan',
        email: 'selin.arslan@kurumsal.io',
        role: 'FullStackEngineer',
        department: 'API Gateway & GraphQL',
      },
      null,
      2
    ),
  },
  {
    id: 'put-user',
    label: 'Kullanıcı Güncelle',
    method: 'PUT',
    path: '/api/v1/users/2',
    description: '200 OK · ID=2 kullanıcısının rol ve departmanını günceller.',
    headers: [{ key: 'Content-Type', value: 'application/json' }],
    body: JSON.stringify(
      {
        fullName: 'Mert Kaya',
        email: 'mert.kaya@kurumsal.io',
        role: 'TechLead',
        department: 'Ödeme & FinTech Core',
        active: true,
      },
      null,
      2
    ),
  },
  {
    id: 'delete-user',
    label: 'Kullanıcı Sil',
    method: 'DELETE',
    path: '/api/v1/users/3',
    description: '200 OK · ID=3 kaydını kaldırır; tekrar çağrılırsa 404 döner.',
    headers: [{ key: 'Accept', value: 'application/json' }],
    body: '',
  },
  {
    id: 'auth-login',
    label: 'JWT Oturum Aç (Login)',
    method: 'POST',
    path: '/api/v1/auth/login',
    description: '200 OK · Bearer JWT token üretir.',
    headers: [{ key: 'Content-Type', value: 'application/json' }],
    body: JSON.stringify(
      {
        email: 'zehra.demir@kurumsal.io',
        password: 'Enterprise#2026',
      },
      null,
      2
    ),
  },
  {
    id: 'protected-401',
    label: 'Yetkisiz Denetim (401)',
    method: 'GET',
    path: '/api/v1/admin/audit',
    description: 'Bearer Token yoksa 401 Unauthorized, eklersen 200 OK döner.',
    headers: [{ key: 'Accept', value: 'application/json' }],
    body: '',
  },
  {
    id: 'server-500',
    label: 'Sunucu Hatası (500)',
    method: 'GET',
    path: '/api/v1/debug/error',
    description: '500 Internal Server Error · GlobalExceptionHandler RFC 7807 çıktısı.',
    headers: [{ key: 'Accept', value: 'application/json' }],
    body: '',
  },
  {
    id: 'graphql-query',
    label: 'GraphQL + DataLoader',
    method: 'POST',
    path: '/graphql',
    description: '200 OK · Tek istekte ilişkisel kullanıcı & sipariş sorgusu (Depth Limit + Introspection korumalı).',
    headers: [
      { key: 'Content-Type', value: 'application/json' },
      { key: 'Authorization', value: `Bearer ${DEMO_JWT}` },
    ],
    body: JSON.stringify(
      {
        query: 'query GetUserWithOrders($id: Int!) { user(id: $id) { fullName role orders { orderNo totalAmount status } } }',
        variables: { id: 1 },
      },
      null,
      2
    ),
  },
  {
    id: 'bola-idor-403',
    label: 'BOLA / IDOR Testi (403)',
    method: 'GET',
    path: '/api/v1/orders/102',
    description: 'Kullanıcı #1 iken #2’ye ait siparişi istemek 403 Forbidden döner (/101 ile dene -> 200 OK).',
    headers: [
      { key: 'Accept', value: 'application/json' },
      { key: 'Authorization', value: `Bearer ${DEMO_JWT}` },
      { key: 'x-actor-id', value: '1' },
      { key: 'x-actor-role', value: 'Member' },
    ],
    body: '',
  },
];

const METHOD_STYLES: Record<HttpMethod, string> = {
  GET: 'text-[#047857] bg-[#ECFDF5] border-[#A7F3D0]',
  POST: 'text-[#9D174D] bg-[#FDF2F8] border-[#FBCFE8]',
  PUT: 'text-[#B45309] bg-[#FFFBEB] border-[#FDE68A]',
  PATCH: 'text-[#6D28D9] bg-[#FAF7F9] border-[#E6D7E1]',
  DELETE: 'text-[#BE123C] bg-[#FFF1F2] border-[#FECDD3]',
};

function getStatusColor(status: number): string {
  if (status >= 200 && status < 300) return 'text-[#047857] bg-[#ECFDF5] border-[#A7F3D0]';
  if (status >= 400 && status < 500) return 'text-[#B45309] bg-[#FFFBEB] border-[#FDE68A]';
  return 'text-[#BE123C] bg-[#FFF1F2] border-[#FECDD3]';
}

export const RestApiLabSection: React.FC = () => {
  const [usersDb, setUsersDb] = useState<MockUser[]>(INITIAL_USERS);
  const [ordersDb, setOrdersDb] = useState<MockOrder[]>(INITIAL_ORDERS);

  const [method, setMethod] = useState<HttpMethod>('GET');
  const [path, setPath] = useState<string>('/api/v1/users');
  const [headers, setHeaders] = useState<HeaderRow[]>([
    { id: 'h1', key: 'Accept', value: 'application/json', enabled: true },
    { id: 'h2', key: 'Content-Type', value: 'application/json', enabled: true },
  ]);
  const [requestBody, setRequestBody] = useState<string>('');
  const [reqTab, setReqTab] = useState<'headers' | 'body'>('body');
  const [resTab, setResTab] = useState<'body' | 'headers' | 'curl'>('body');
  const [response, setResponse] = useState<ApiResponse | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [copiedCurl, setCopiedCurl] = useState(false);

  const activeHeadersMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const h of headers) {
      if (h.enabled && h.key.trim()) {
        map[h.key.trim().toLowerCase()] = h.value.trim();
      }
    }
    return map;
  }, [headers]);

  const curlPreview = useMemo(() => {
    const parts = [`curl -X ${method} "https://api.kodatolyesi.internal${path}"`];
    for (const h of headers) {
      if (h.enabled && h.key.trim()) {
        parts.push(`  -H "${h.key.trim()}: ${h.value.trim()}"`);
      }
    }
    if (['POST', 'PUT', 'PATCH'].includes(method) && requestBody.trim()) {
      const compact = requestBody.replace(/\s+/g, ' ').replace(/'/g, "\\'");
      parts.push(`  -d '${compact}'`);
    }
    return parts.join(' \\\n');
  }, [method, path, headers, requestBody]);

  const loadPreset = (preset: ApiPreset) => {
    setMethod(preset.method);
    setPath(preset.path);
    setHeaders(
      preset.headers.map((h, idx) => ({
        id: `preset_${preset.id}_${idx}`,
        key: h.key,
        value: h.value,
        enabled: true,
      }))
    );
    setRequestBody(preset.body);
    setReqTab(preset.body ? 'body' : 'headers');
  };

  const injectBearerToken = () => {
    setHeaders((prev) => {
      const exists = prev.some((h) => h.key.trim().toLowerCase() === 'authorization');
      if (exists) {
        return prev.map((h) =>
          h.key.trim().toLowerCase() === 'authorization'
            ? { ...h, value: `Bearer ${DEMO_JWT}`, enabled: true }
            : h
        );
      }
      return [
        ...prev,
        {
          id: `auth_${Date.now()}`,
          key: 'Authorization',
          value: `Bearer ${DEMO_JWT}`,
          enabled: true,
        },
      ];
    });
    toast.success('Bearer JWT Authorization header eklendi');
  };

  const formatRequestJson = () => {
    if (!requestBody.trim()) return;
    try {
      const parsed = JSON.parse(requestBody);
      setRequestBody(JSON.stringify(parsed, null, 2));
      toast.success('JSON gövdesi biçimlendirildi');
    } catch {
      toast.error('Geçersiz JSON söz dizimi — lütfen tırnak ve virgülleri kontrol et');
    }
  };

  const resetMockServer = () => {
    setUsersDb(INITIAL_USERS);
    setOrdersDb(INITIAL_ORDERS);
    setResponse(null);
    setHistory([]);
    toast('Sanal API sunucu veritabanı başlangıç durumuna sıfırlandı');
  };

  const executeRequest = () => {
    const started = performance.now();
    const cleanPath = path.trim().split('?')[0].replace(/\/+$/, '') || '/';
    const queryStr = path.includes('?') ? path.split('?')[1] : '';
    const queryParams = new URLSearchParams(queryStr);
    const traceId = `req_${Math.random().toString(36).slice(2, 10)}`;

    const buildRes = (status: number, statusText: string, body: unknown): ApiResponse => {
      const serialized = JSON.stringify(body, null, 2);
      const durationMs = Math.max(4, Math.round(performance.now() - started + 11));
      return {
        status,
        statusText,
        durationMs,
        sizeBytes: new Blob([serialized]).size,
        headers: {
          'content-type': 'application/json; charset=utf-8',
          'x-trace-id': traceId,
          'x-ratelimit-remaining': '98',
          'cache-control': method === 'GET' ? 'private, max-age=30' : 'no-store',
        },
        body,
        timestamp: new Date().toLocaleTimeString('tr-TR'),
      };
    };

    const parseJsonBody = (): { ok: true; data: Record<string, unknown> } | { ok: false; res: ApiResponse } => {
      if (!requestBody.trim()) {
        return {
          ok: false,
          res: buildRes(400, 'Bad Request', {
            type: 'urn:api:error:bad-request',
            title: 'İstek gövdesi boş olamaz',
            status: 400,
            traceId,
          }),
        };
      }
      try {
        const parsed = JSON.parse(requestBody);
        if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
          throw new Error('Object required');
        }
        return { ok: true, data: parsed as Record<string, unknown> };
      } catch {
        return {
          ok: false,
          res: buildRes(400, 'Bad Request', {
            type: 'urn:api:error:bad-request',
            title: 'JSON Ayrıştırma Hatası',
            status: 400,
            detail: 'Request body geçerli bir JSON nesnesi olmalıdır.',
            traceId,
          }),
        };
      }
    };

    let result: ApiResponse;

    if (cleanPath === '/api/v1/health' && method === 'GET') {
      result = buildRes(200, 'OK', {
        status: 'Healthy',
        service: 'KodAtolyesi.EnterpriseApi',
        database: 'Connected',
        usersCount: usersDb.length,
        ordersCount: ordersDb.length,
        timestampUtc: new Date().toISOString(),
      });
    } else if (cleanPath === '/api/v1/debug/error') {
      result = buildRes(500, 'Internal Server Error', {
        type: 'urn:api:error:internal-error',
        title: 'Beklenmeyen Sunucu Hatası',
        status: 500,
        detail:
          'GlobalExceptionHandler tarafından yakalanan üretim istisnası. İç stack trace güvenlik gereği istemciye gizlendi.',
        traceId,
      });
    } else if (cleanPath === '/api/v1/auth/login' && method === 'POST') {
      const parsed = parseJsonBody();
      if (!parsed.ok) {
        result = parsed.res;
      } else {
        const email = String(parsed.data.email ?? '').trim();
        const password = String(parsed.data.password ?? '').trim();
        if (!email || password.length < 6) {
          result = buildRes(401, 'Unauthorized', {
            type: 'urn:api:error:unauthorized',
            title: 'Kimlik Doğrulama Başarısız',
            status: 401,
            detail: 'E-posta veya parola geçersiz.',
            traceId,
          });
        } else {
          result = buildRes(200, 'OK', {
            tokenType: 'Bearer',
            expiresIn: 3600,
            accessToken: DEMO_JWT,
            user: { email, role: 'Admin' },
          });
        }
      }
    } else if (cleanPath === '/api/v1/admin/audit' && method === 'GET') {
      const authHeader = activeHeadersMap['authorization'] ?? '';
      if (!authHeader.startsWith('Bearer ') || authHeader.slice(7).trim().length < 20) {
        result = buildRes(401, 'Unauthorized', {
          type: 'urn:api:error:unauthorized',
          title: 'Yetkilendirme Gerekli',
          status: 401,
          detail:
            'Bu uç nokta geçerli bir "Authorization: Bearer <JWT>" başlığı gerektirir. Üstteki "Bearer Token Ekle" tuşunu kullanabilirsin.',
          traceId,
        });
      } else {
        result = buildRes(200, 'OK', {
          authorizedAs: 'Zehra Demir (Admin)',
          auditLogs: [
            { id: 'log_901', action: 'USER_ROLE_UPDATED', actor: 'zehra.demir', status: 'Success' },
            { id: 'log_902', action: 'DB_INDEX_VERIFIED', actor: 'system', status: 'Success' },
          ],
        });
      }
    } else if (cleanPath === '/api/v1/users') {
      if (method === 'GET') {
        const roleFilter = queryParams.get('role');
        const filtered = roleFilter
          ? usersDb.filter((u) => u.role.toLowerCase() === roleFilter.toLowerCase())
          : usersDb;
        result = buildRes(200, 'OK', {
          totalCount: filtered.length,
          items: filtered,
        });
      } else if (method === 'POST') {
        const parsed = parseJsonBody();
        if (!parsed.ok) {
          result = parsed.res;
        } else {
          const fullName = String(parsed.data.fullName ?? '').trim();
          const email = String(parsed.data.email ?? '').trim();
          if (!fullName || !email.includes('@')) {
            result = buildRes(400, 'Bad Request', {
              type: 'urn:api:error:validation',
              title: 'Doğrulama Hatası',
              status: 400,
              errors: {
                fullName: !fullName ? ['Ad soyad zorunludur.'] : undefined,
                email: !email.includes('@') ? ['Geçerli bir e-posta adresi girilmelidir.'] : undefined,
              },
              traceId,
            });
          } else {
            const nextId = usersDb.reduce((m, u) => Math.max(m, u.id), 0) + 1;
            const created: MockUser = {
              id: nextId,
              fullName,
              email,
              role: (['FullStackEngineer', 'AppSecEngineer', 'TechLead', 'Admin', 'QA'].includes(
                String(parsed.data.role)
              )
                ? String(parsed.data.role)
                : 'FullStackEngineer') as MockUser['role'],
              department: String(parsed.data.department ?? 'Backend Ekibi'),
              active: parsed.data.active !== false,
            };
            setUsersDb((prev) => [...prev, created]);
            result = buildRes(201, 'Created', created);
          }
        }
      } else {
        result = buildRes(405, 'Method Not Allowed', {
          title: `${method} metodu /api/v1/users için desteklenmiyor`,
          allowed: ['GET', 'POST'],
        });
      }
    } else if (/^\/api\/v1\/users\/\d+$/.test(cleanPath)) {
      const id = Number(cleanPath.split('/').pop());
      const existing = usersDb.find((u) => u.id === id);
      if (!existing) {
        result = buildRes(404, 'Not Found', {
          type: 'urn:api:error:not-found',
          title: 'Kullanıcı Bulunamadı',
          status: 404,
          detail: `ID=${id} numaralı kullanıcı veritabanında mevcut değil.`,
          traceId,
        });
      } else if (method === 'GET') {
        result = buildRes(200, 'OK', existing);
      } else if (method === 'PUT' || method === 'PATCH') {
        const parsed = parseJsonBody();
        if (!parsed.ok) {
          result = parsed.res;
        } else {
          const updated: MockUser = {
            ...existing,
            fullName: parsed.data.fullName ? String(parsed.data.fullName) : existing.fullName,
            email: parsed.data.email ? String(parsed.data.email) : existing.email,
            role: (['FullStackEngineer', 'AppSecEngineer', 'TechLead', 'Admin', 'QA'].includes(String(parsed.data.role))
              ? String(parsed.data.role)
              : existing.role) as MockUser['role'],
            department: parsed.data.department
              ? String(parsed.data.department)
              : existing.department,
            active: typeof parsed.data.active === 'boolean' ? parsed.data.active : existing.active,
          };
          setUsersDb((prev) => prev.map((u) => (u.id === id ? updated : u)));
          result = buildRes(200, 'OK', updated);
        }
      } else if (method === 'DELETE') {
        setUsersDb((prev) => prev.filter((u) => u.id !== id));
        result = buildRes(200, 'OK', { deleted: true, id });
      } else {
        result = buildRes(405, 'Method Not Allowed', {
          title: `${method} metodu desteklenmiyor`,
        });
      }
    } else if (cleanPath === '/api/v1/orders' && method === 'GET') {
      result = buildRes(200, 'OK', { totalCount: ordersDb.length, items: ordersDb });
    } else if (cleanPath === '/api/v1/orders' && method === 'POST') {
      const parsed = parseJsonBody();
      if (!parsed.ok) {
        result = parsed.res;
      } else {
        const amount = Number(parsed.data.totalAmount ?? 0);
        const customerId = Number(parsed.data.customerId ?? 1);
        if (!Number.isFinite(amount) || amount <= 0) {
          result = buildRes(400, 'Bad Request', {
            title: 'Geçersiz Sipariş Tutarı',
            status: 400,
            detail: 'totalAmount sıfırdan büyük sayısal bir değer olmalıdır.',
          });
        } else {
          const nextId = ordersDb.reduce((m, o) => Math.max(m, o.id), 100) + 1;
          const created: MockOrder = {
            id: nextId,
            orderNo: `ORD-2026-0${nextId}`,
            customerId,
            totalAmount: amount,
            currency: 'TRY',
            status: 'Pending',
            createdAt: new Date().toISOString(),
          };
          setOrdersDb((prev) => [...prev, created]);
          result = buildRes(201, 'Created', created);
        }
      }
    } else if (/^\/api\/v1\/orders\/\d+$/.test(cleanPath) && method === 'GET') {
      const orderId = Number(cleanPath.split('/').pop());
      const order = ordersDb.find((o) => o.id === orderId);
      const authHeader = activeHeadersMap['authorization'] ?? '';
      if (!authHeader.startsWith('Bearer ') || authHeader.slice(7).trim().length < 20) {
        result = buildRes(401, 'Unauthorized', {
          type: 'urn:api:error:unauthorized',
          title: 'Kimlik Doğrulama Gerekli',
          status: 401,
          detail: 'Sipariş detayı için Authorization: Bearer <JWT> başlığı zorunludur.',
          traceId,
        });
      } else if (!order) {
        result = buildRes(404, 'Not Found', {
          title: 'Sipariş Bulunamadı',
          status: 404,
          detail: `ID=${orderId} numaralı sipariş mevcut değil.`,
          traceId,
        });
      } else {
        const actorId = Number(activeHeadersMap['x-actor-id'] ?? '1');
        const actorRole = (activeHeadersMap['x-actor-role'] ?? 'Admin').toLowerCase();
        if (actorRole !== 'admin' && order.customerId !== actorId) {
          result = buildRes(403, 'Forbidden', {
            type: 'urn:api:error:bola-blocked',
            title: 'BOLA / IDOR Yetki İhlali Engellendi',
            status: 403,
            detail: `Kullanıcı #${actorId} yalnızca kendi siparişlerine erişebilir (Bu kayıt customerId=${order.customerId} kullanıcısına ait).`,
            securityControl: 'req.user.id === order.customerId',
            traceId,
          });
        } else {
          result = buildRes(200, 'OK', order);
        }
      }
    } else if (cleanPath === '/graphql' && method === 'POST') {
      const parsed = parseJsonBody();
      if (!parsed.ok) {
        result = parsed.res;
      } else {
        const queryText = String(parsed.data.query ?? '');
        const vars = (parsed.data.variables as Record<string, unknown> | undefined) ?? {};
        const targetId = Number(vars.id ?? 1);
        if (queryText.includes('__schema') || queryText.includes('__type')) {
          result = buildRes(400, 'Bad Request', {
            errors: [
              {
                message: 'Üretim ortamında GraphQL Introspection güvenlik nedeniyle devre dışıdır.',
                extensions: { code: 'GRAPHQL_INTROSPECTION_DISABLED' },
              },
            ],
            traceId,
          });
        } else {
          const depth = (queryText.match(/\{/g) ?? []).length;
          if (depth > 5) {
            result = buildRes(400, 'Bad Request', {
              errors: [
                {
                  message: `Sorgu derinliği (${depth}) maksimum sınırı (5) aşıyor.`,
                  extensions: { code: 'GRAPHQL_DEPTH_LIMIT_EXCEEDED' },
                },
              ],
              traceId,
            });
          } else {
            const targetUser = usersDb.find((u) => u.id === targetId) ?? usersDb[0];
            const userOrders = ordersDb.filter((o) => o.customerId === targetUser.id);
            result = buildRes(200, 'OK', {
              data: {
                user: {
                  id: targetUser.id,
                  fullName: targetUser.fullName,
                  role: targetUser.role,
                  orders: userOrders,
                },
              },
              extensions: {
                dataLoaderBatchedQueries: 2,
                depth,
                maxAllowedDepth: 5,
              },
            });
          }
        }
      }
    } else {
      result = buildRes(404, 'Not Found', {
        type: 'urn:api:error:not-found',
        title: 'Endpoint Bulunamadı',
        status: 404,
        detail: `${method} ${cleanPath} için kayıtlı bir rota bulunamadı.`,
        availableRoutes: [
          'GET/POST /api/v1/users',
          'GET/PUT/PATCH/DELETE /api/v1/users/:id',
          'GET/POST /api/v1/orders',
          'GET /api/v1/orders/:id (BOLA Kontrolü)',
          'POST /graphql (DataLoader & Depth Limit)',
          'POST /api/v1/auth/login',
          'GET /api/v1/admin/audit',
          'GET /api/v1/health',
          'GET /api/v1/debug/error',
        ],
        traceId,
      });
    }

    setResponse(result);
    setHistory((prev) => [
      {
        id: traceId,
        method,
        path: path.trim(),
        status: result.status,
        durationMs: result.durationMs,
        headers: headers.map((h) => ({ ...h })),
        body: requestBody,
        timestamp: result.timestamp,
      },
      ...prev.slice(0, 14),
    ]);
  };

  const handleCopyCurl = () => {
    void navigator.clipboard.writeText(curlPreview);
    setCopiedCurl(true);
    toast.success('cURL komutu kopyalandı');
    window.setTimeout(() => setCopiedCurl(false), 1800);
  };

  return (
    <section className="py-10 lg:py-12">
      <div className="max-w-[1200px] mx-auto px-6 space-y-6">
        {/* Section Intro */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E6D7E1] pb-5">
          <div className="space-y-1.5">
            <span className="font-mono text-xs text-[#9D174D]">
              REST, GraphQL & AppSec Laboratuvarı · Canlı Sanal Sunucu
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#1F1622]">
              HTTP, GraphQL ve Yetki Kontrollerini Canlı Test Et
            </h2>
            <p className="text-sm text-[#5A4B5E] max-w-2xl">
              GET/POST/PUT/DELETE isteklerini, POST /graphql DataLoader sorgularını, Bearer JWT
              doğrulamasını ve BOLA/IDOR (403) sahiplik kontrollerini sanal sunucu üzerinde dene.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={injectBearerToken}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#FDF2F8] border border-[#FBCFE8] text-xs font-medium text-[#881337] hover:border-[#9D174D] transition-colors cursor-pointer whitespace-nowrap"
            >
              <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Bearer Token Ekle</span>
            </button>
            <button
              type="button"
              onClick={resetMockServer}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-[#E6D7E1] text-xs font-medium text-[#5A4B5E] hover:border-[#9D174D] hover:text-[#1F1622] transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Veriyi Sıfırla</span>
            </button>
          </div>
        </div>

        {/* Preset Scenario Bar */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#6B5A70]">Hazır Kurumsal Senaryolar</p>
          <div className="flex flex-wrap gap-2">
            {API_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => loadPreset(preset)}
                title={preset.description}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-[#E6D7E1] hover:border-[#9D174D] text-xs text-[#231926] transition-colors cursor-pointer"
              >
                <span
                  className={`font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded border ${METHOD_STYLES[preset.method]}`}
                >
                  {preset.method}
                </span>
                <span className="font-medium">{preset.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Request URL Bar */}
        <div className="p-4 rounded-xl bg-white border border-[#E6D7E1] space-y-4">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <select
              aria-label="HTTP Metodu"
              value={method}
              onChange={(e) => setMethod(e.target.value as HttpMethod)}
              className="sm:w-32 h-11 px-3 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] font-mono text-xs font-semibold text-[#1F1622] focus:outline-none focus:border-[#9D174D] cursor-pointer"
            >
              {(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'] as HttpMethod[]).map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>

            <input
              type="text"
              aria-label="Endpoint yolu"
              value={path}
              onChange={(e) => setPath(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') executeRequest();
              }}
              placeholder="/api/v1/users"
              className="flex-1 h-11 px-3.5 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] font-mono text-xs text-[#1F1622] focus:outline-none focus:border-[#9D174D]"
            />

            <button
              type="button"
              onClick={executeRequest}
              className="inline-flex items-center justify-center gap-2 px-5 h-11 rounded-lg bg-[#9D174D] text-white text-xs font-semibold hover:bg-[#831843] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>İsteği Gönder</span>
            </button>
          </div>

          {/* Two-column Request Builder + Response Inspector */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-2 border-t border-[#EFE5EC]">
            {/* Left: Request Configuration */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1]">
                  <button
                    type="button"
                    onClick={() => setReqTab('headers')}
                    className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                      reqTab === 'headers'
                        ? 'bg-white text-[#881337] shadow-xs'
                        : 'text-[#5A4B5E] hover:text-[#1F1622]'
                    }`}
                  >
                    Headers ({headers.filter((h) => h.enabled && h.key.trim()).length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setReqTab('body')}
                    className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                      reqTab === 'body'
                        ? 'bg-white text-[#881337] shadow-xs'
                        : 'text-[#5A4B5E] hover:text-[#1F1622]'
                    }`}
                  >
                    JSON Body
                  </button>
                </div>

                {reqTab === 'body' ? (
                  <button
                    type="button"
                    onClick={formatRequestJson}
                    className="text-xs font-medium text-[#9D174D] hover:underline cursor-pointer"
                  >
                    JSON Biçimlendir
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      setHeaders((prev) => [
                        ...prev,
                        { id: `h_${Date.now()}`, key: '', value: '', enabled: true },
                      ])
                    }
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#9D174D] hover:underline cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Header Ekle</span>
                  </button>
                )}
              </div>

              {reqTab === 'headers' ? (
                <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
                  {headers.map((row) => (
                    <div key={row.id} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={row.enabled}
                        onChange={(e) =>
                          setHeaders((prev) =>
                            prev.map((h) =>
                              h.id === row.id ? { ...h, enabled: e.target.checked } : h
                            )
                          )
                        }
                        aria-label="Header aktif"
                        className="accent-[#9D174D] cursor-pointer"
                      />
                      <input
                        type="text"
                        value={row.key}
                        onChange={(e) =>
                          setHeaders((prev) =>
                            prev.map((h) => (h.id === row.id ? { ...h, key: e.target.value } : h))
                          )
                        }
                        placeholder="Header adı"
                        className="w-36 sm:w-40 h-9 px-2.5 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] font-mono text-xs text-[#1F1622]"
                      />
                      <input
                        type="text"
                        value={row.value}
                        onChange={(e) =>
                          setHeaders((prev) =>
                            prev.map((h) =>
                              h.id === row.id ? { ...h, value: e.target.value } : h
                            )
                          )
                        }
                        placeholder="Değer"
                        className="flex-1 min-w-0 h-9 px-2.5 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] font-mono text-xs text-[#1F1622]"
                      />
                      <button
                        type="button"
                        onClick={() => setHeaders((prev) => prev.filter((h) => h.id !== row.id))}
                        aria-label="Header satırını sil"
                        className="p-2 text-[#6B5A70] hover:text-[#BE123C] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <textarea
                  value={requestBody}
                  onChange={(e) => setRequestBody(e.target.value)}
                  rows={11}
                  spellCheck={false}
                  placeholder={
                    method === 'GET' || method === 'DELETE'
                      ? 'GET ve DELETE istekleri genellikle body gerektirmez.'
                      : '{\n  "fullName": "Örnek Kullanıcı",\n  "email": "ornek@kurumsal.io"\n}'
                  }
                  className="w-full p-3.5 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] font-mono text-xs text-[#1F1622] leading-relaxed focus:outline-none focus:border-[#9D174D]"
                />
              )}

              {/* Live In-Memory Table Summary */}
              <div className="pt-2 border-t border-[#EFE5EC] flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#6B5A70] tabular-nums">
                <span>Canlı Sanal Kayıtlar:</span>
                <span>Kullanıcılar: {usersDb.length}</span>
                <span>·</span>
                <span>Siparişler: {ordersDb.length}</span>
              </div>
            </div>

            {/* Right: Response Output */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1]">
                  {(
                    [
                      { id: 'body', label: 'Yanıt (JSON)' },
                      { id: 'headers', label: 'Response Headers' },
                      { id: 'curl', label: 'cURL' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setResTab(tab.id)}
                      className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                        resTab === tab.id
                          ? 'bg-white text-[#881337] shadow-xs'
                          : 'text-[#5A4B5E] hover:text-[#1F1622]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {response && (
                  <div className="flex items-center gap-2 text-xs tabular-nums">
                    <span
                      className={`font-mono font-semibold px-2 py-0.5 rounded border ${getStatusColor(response.status)}`}
                    >
                      {response.status} {response.statusText}
                    </span>
                    <span className="font-mono text-[11px] text-[#6B5A70]">
                      {response.durationMs} ms · {response.sizeBytes} B
                    </span>
                  </div>
                )}
              </div>

              {resTab === 'curl' ? (
                <div className="relative">
                  <pre className="p-4 rounded-lg bg-[#1F1622] text-[#F4EDF2] font-mono text-xs overflow-x-auto leading-relaxed min-h-[260px]">
                    {curlPreview}
                  </pre>
                  <button
                    type="button"
                    onClick={handleCopyCurl}
                    className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/10 text-white text-[11px] hover:bg-white/20 cursor-pointer"
                  >
                    {copiedCurl ? (
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{copiedCurl ? 'Kopyalandı' : 'Kopyala'}</span>
                  </button>
                </div>
              ) : !response ? (
                <div className="min-h-[260px] rounded-lg bg-[#FAF7F9] border border-dashed border-[#E6D7E1] flex flex-col items-center justify-center p-6 text-center space-y-2">
                  <Play className="w-6 h-6 text-[#9D174D]" aria-hidden="true" />
                  <p className="text-sm font-medium text-[#1F1622]">
                    Henüz bir HTTP isteği gönderilmedi
                  </p>
                  <p className="text-xs text-[#6B5A70] max-w-sm">
                    Yukarıdan bir kurumsal senaryo seç veya kendi yolunu yazıp &ldquo;İsteği
                    Gönder&rdquo; butonuna tıkla.
                  </p>
                </div>
              ) : resTab === 'headers' ? (
                <div className="rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] divide-y divide-[#EFE5EC] min-h-[260px]">
                  {Object.entries(response.headers).map(([k, v]) => (
                    <div
                      key={k}
                      className="px-3.5 py-2.5 flex items-center justify-between gap-4 font-mono text-xs"
                    >
                      <span className="font-semibold text-[#881337]">{k}</span>
                      <span className="text-[#4A3B4F] truncate">{v}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <pre className="p-4 rounded-lg bg-[#1F1622] text-[#F4EDF2] font-mono text-xs overflow-auto leading-relaxed max-h-[300px] min-h-[260px]">
                  {JSON.stringify(response.body, null, 2)}
                </pre>
              )}
            </div>
          </div>
        </div>

        {/* Request History Table */}
        {history.length > 0 && (
          <div className="rounded-xl bg-white border border-[#E6D7E1] overflow-hidden">
            <div className="px-4 py-3 border-b border-[#EFE5EC] flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1F1622]">
                <Clock className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
                <span>Son İstek Geçmişi (Tekrar çalıştırmak için tıkla)</span>
              </div>
              <span className="font-mono text-[11px] text-[#6B5A70] tabular-nums">
                {history.length} kayıt
              </span>
            </div>
            <div className="divide-y divide-[#EFE5EC]">
              {history.slice(0, 6).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setMethod(item.method);
                    setPath(item.path);
                    setHeaders(item.headers);
                    setRequestBody(item.body);
                  }}
                  className="w-full px-4 py-2.5 flex items-center justify-between gap-4 text-left hover:bg-[#FAF7F9] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded border shrink-0 ${METHOD_STYLES[item.method]}`}
                    >
                      {item.method}
                    </span>
                    <span className="font-mono text-xs text-[#1F1622] truncate">{item.path}</span>
                  </div>
                  <div className="flex items-center gap-3 font-mono text-[11px] text-[#6B5A70] tabular-nums shrink-0">
                    <span className="font-semibold text-[#231926]">{item.status}</span>
                    <span>{item.durationMs} ms</span>
                    <span className="hidden sm:inline">{item.timestamp}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
