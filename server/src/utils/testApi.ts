import axios from 'axios';

const API_URL = 'http://localhost:5000/api/users';

const testAPI = async () => {
    try {
        console.log('Testing Create User...');
        const newUser = { name: 'Test User', email: `test${Date.now()}@example.com` };
        const createRes = await axios.post(API_URL, newUser);
        console.log('Create User Response:', createRes.data);
        const userId = createRes.data.id;

        console.log('\nTesting Get All Users...');
        const getAllRes = await axios.get(API_URL);
        console.log('Get All Users Response:', getAllRes.data);

        console.log(`\nTesting Get User by ID (${userId})...`);
        const getRes = await axios.get(`${API_URL}`);
        console.log('Get User Response:', getRes.data);

        console.log(`\nTesting Update User (${userId})...`);
        const updateRes = await axios.put(`${API_URL}/${userId}`, { name: 'Updated User', email: newUser.email });
        console.log('Update User Response:', updateRes.data);

        // console.log(`\nTesting Delete User (${userId})...`);
        // const deleteRes = await axios.delete(`${API_URL}/${userId}`);
        // console.log('Delete User Response:', deleteRes.data);

    } catch (error: any) {
        console.error('Error testing API:', error.response ? error.response.data : error.message);
    }
};

testAPI();
