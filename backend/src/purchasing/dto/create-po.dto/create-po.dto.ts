export class CreatePoDto {
  supplier_id: string;
  order_date: string;
  status?: string; // 'draft', 'submitted', 'received'
}
