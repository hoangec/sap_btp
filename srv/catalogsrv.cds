using { relationshipdemo.db as db } from '../db/relationshipdemo';

service relationshipSrv {
    entity HeaderSet as projection on db.Header;
    entity ItemSet as projection on db.Item;
    // compostion relation
    entity SaleHeaderSet as projection on db.SaleHeader;
    entity SaleItemSet as projection on db.SaleItem;
    // 
    entity SoSet as projection on db.so;    
}

annotate relationshipSrv.SaleHeaderSet with @(
    UI: {
        SelectionFields  : [
            ID,name
        ],
        LineItem: [
            { Value: ID, Label: 'Sale ID'},
            { Value: name , Label: 'Sale Name'},           
        ]
    }
);
