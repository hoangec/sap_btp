namespace relationshipdemo.db;
using { cuid, managed } from '@sap/cds/common';


entity Header {
    key ID: UUID;
    name: String(100);
    item_details: Association to many Item on item_details.header_id = ID;

}

entity Item {
    key ID: UUID;
    name: String(100);
    quantity: Integer;
    header_id: UUID;    
}


entity SaleHeader {
    key ID: UUID;
    name: String(100);
    sale_item_details_cm: Composition of many SaleItem on sale_item_details_cm.sale_header = $self; 

}
entity SaleItem {
    key ID: UUID;
    sale_header: Association to SaleHeader;
    name: String(100);
    quantity: Integer;
}

// cac su dung aspect de managed va cuid de tu dong sinh ra truong ID va truong createdAt, modifiedAt, createdBy, modifiedBy
entity  so : cuid,managed {
    name: String(100);    
}