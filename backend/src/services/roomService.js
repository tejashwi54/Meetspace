const roomRepository = require('../repositories/roomRepository');

async function listRooms() {
  return roomRepository.getAllRooms();
}

module.exports = { listRooms };
