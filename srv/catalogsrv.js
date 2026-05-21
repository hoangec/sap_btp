const cds = require('@sap/cds');
const { UPDATE } = require('@sap/cds/lib/ql/cds-ql');
const { Header,so } = cds.entities;

module.exports = srv =>{
    const db = cds.db;
    srv.on('READ', 'HeaderSet', async (req, res) => {
       let query = SELECT.from('Header');
       const filter = req.query.SELECT.where; 
       if(filter){
        query = query.where(filter);
       }       
       results = [];
       results = await db.run(query);
    //    results = await db.run(
    //     SELECT.from(Header).where({ ID: req.data.ID })
    //    );
       return results;
    }); 
    // thuc hien custom craete
    srv.on('CREATE', 'HeaderSet', async (req, res) => {      
        const results =await db.run(
            INSERT.into(Header).entries(req.data)
        );
        return results;
    });

    srv.on('CREATE', 'SoSet', async (req, res) => {      
        const results =await db.run(
            INSERT.into(so).entries(req.data)
        );
        return results;
    });
    // update
    srv.on('UPDATE', 'SoSet', async (req, res) => {      
        const results =await db.run(
            UPDATE(so).set(req.data).where({ ID: req.data.ID }) 
        ).then((reslove, reject) => {
            if (reslove) {
                console.log('Record updated successfully');
                return req.data;
            }
            else {
                console.log('No record found to update kg tim thay');
                return req.error(400, 'Record not found');
            }
        }).catch((err) => {
            console.error('Error updating record:', err);
            return req.error(500, 'Internal Server Error');
        });        
    });
    // cac hoook beferr va after
    srv.before('CREATE', 'HeaderSet', async (req) => {
        console.log('Before creating HeaderSet:', req.data);        
        // Thực hiện các thao tác trước khi tạo bản ghi
        if(req.data && req.data.name === 'test'){
            console.log('Creating HeaderSet with name "test"');
            return req.error(400, 'Name "test" is not allowed');
        }   
    });
}