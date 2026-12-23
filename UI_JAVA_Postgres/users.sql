CREATE TABLE users (
    id SERIAL PRIMARY KEY, 
    name VARCHAR(255) NOT NULL,     
    gender VARCHAR(255) NOT NULL,   
    phone VARCHAR(255) NOT NULL,    
    email VARCHAR(255) NOT NULL,    
    street VARCHAR(255) NOT NULL,   
    city VARCHAR(255) NOT NULL,     
    state VARCHAR(255) NOT NULL,    
    country VARCHAR(255) NOT NULL,  
    pincode INTEGER NOT NULL,       
    DOB DATE  NOT NULL              
);


select * from users

delete from users where id =2