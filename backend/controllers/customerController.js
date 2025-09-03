import customerModel from "../models/customerModel.js";


//Add Customer

export const addCustomer = async (req,res) => {
    const { name,email,phone,address } = req.body
    if(!name || !email || !phone || !address){
        return res.json({error:"Enter all fields"})
    }
    const newCustomer = await customerModel.create({
        name,
        email,
        phone,
        address
    })
    return res.json({message : "New Customer Added",customer:newCustomer })
}

//Get All Customer

export const getAllCustomers = async (req,res) => {
    try{
        const customers = await customerModel.find()
        res.json(customers)
    }catch(error){
         res.json({error:error.message})
    }
}

//Edit Customer

export const updateCustomer = async (req, res) => {
  const id = req.params.id;
  try {
    const customer = await customerModel.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    res.json(customer);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


//Delete Customer


export const deleteCustomer = async (req, res) => {
  const id = req.params.id;
  const result = await customerModel.findByIdAndDelete(id);
  res.json({ message: "Customer deleted" });
};
