export type UserRole = 'artesao' | 'consumidor' | 'fornecedor' | 'instrutor';

export type SidebarTab =
  | 'casa'
  | 'pesquisa'
  | 'mensagens'
  | 'clientes'
  | 'postagens'
  | 'produtos'
  | 'perfil'
  | 'configuracoes';

export type PublicationStatus = 'Publicado' | 'Sob Encomenda' | 'Esgotado' | 'Rascunho';

export type OrderStatus = 'Orçamento' | 'Em Produção' | 'Pronto' | 'Entregue';

export type TutorialLevel = 'Iniciante' | 'Intermediário' | 'Avançado';

export type TutorialAccess = 'Gratuito' | 'Pago';

export type CraftCategory =
  | 'Cerâmica'
  | 'Têxtil & Macramê'
  | 'Biojoias'
  | 'Xilogravura'
  | 'Cestaria'
  | 'Matéria-Prima';

export interface UserProfile {
  id: string;
  name: string;
  handle: string;
  role: UserRole;
  roleLabel: string;
  city: string;
  specialty: string;
  bio: string;
  storeName?: string;
  deliveryPolicy?: string;
  yearsActive: number;
  verified: boolean;
  followers?: number;
  following?: boolean;
}

export interface ClientContact {
  id: string;
  name: string;
  city: string;
  roleTag: string;
  phone: string;
  notes: string;
}

export interface CraftComment {
  id: string;
  authorId: string;
  authorName: string;
  authorRoleInitial: string;
  authorRole: string;
  text: string;
  createdAt: string;
  likes: number;
  likedByMe?: boolean;
}

export interface CraftPost {
  id: string;
  title: string;
  description: string;
  category: Exclude<CraftCategory, 'Matéria-Prima'>;
  price: number;
  status: PublicationStatus;
  artisanId: string;
  artisanName: string;
  artisanRoleLabel: string;
  city: string;
  dimensions: string;
  materials: string;
  productionDays: number;
  imageUrl?: string;
  illustrationKey?: 'xilo' | 'cestaria' | 'renda';
  likes: number;
  likedByMe: boolean;
  savedByMe?: boolean;
  comments: CraftComment[];
  createdAt: string;
}

export interface SupplyItem {
  id: string;
  name: string;
  category: string;
  supplierId: string;
  supplierName: string;
  city: string;
  unitPrice: number;
  unitLabel: string;
  minOrder: number;
  stockStatus: 'Em estoque' | 'Baixo estoque' | 'Sob consulta';
  description: string;
  imageUrl?: string;
  illustrationKey?: 'pigmentos' | 'linho' | 'ferramentas';
}

export interface TutorialStep {
  title: string;
  duration: string;
  detail: string;
}

export interface TutorialLesson {
  id: string;
  title: string;
  category: string;
  level: TutorialLevel;
  access: TutorialAccess;
  price?: number;
  unlocked?: boolean;
  instructorId: string;
  instructorName: string;
  durationTotal: string;
  summary: string;
  materialsList: string[];
  steps: TutorialStep[];
  imageUrl?: string;
  illustrationKey?: 'macrame_guide' | 'xilo_guide' | 'precificacao_guide';
}

export interface OrderRecord {
  id: string;
  code: string;
  pieceTitle: string;
  craftPostId?: string;
  clientName: string;
  artisanId: string;
  artisanName: string;
  quantity: number;
  totalPrice: number;
  dueDate: string;
  status: OrderStatus;
  notes: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: string;
}

export interface ChatThread {
  id: string;
  participantId: string;
  participantName: string;
  participantRole: string;
  participantCity: string;
  contextLabel: string;
  unreadCount: number;
  messages: ChatMessage[];
}
