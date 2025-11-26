import { Injectable } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import { CreateSupplierDto } from './dto/create-supplier.dto/create-supplier.dto';
import { CreatePurchaseOrderDto } from './dto/create-po.dto/create-po.dto';
import { CreatePoItemDto } from './dto/create-po-item.dto';

@Injectable()
export class PurchasingService {
  constructor(private readonly supabase: SupabaseService) {}

  // SUPPLIER
  async createSupplier(dto: CreateSupplierDto) {
    return this.supabase.getClient().from('suppliers').insert(dto);
  }

  async getSuppliers() {
    return this.supabase.getClient().from('suppliers').select('*');
  }

  // PURCHASE ORDER
  async createPO(dto: CreatePurchaseOrderDto) {
    return this.supabase.getClient().from('purchase_orders').insert(dto);
  }

  async getPOList() {
    return this.supabase
      .getClient()
      .from('purchase_orders')
      .select('*, suppliers(*)');
  }

  // PO ITEM
  async addPOItem(dto: CreatePoItemDto) {
    return this.supabase.getClient().from('po_items').insert(dto);
  }

  async getPOItems(po_id: string) {
    return this.supabase
      .getClient()
      .from('po_items')
      .select('*')
      .eq('po_id', po_id);
  }
}
