const {sequelize} = require("../config/db")
const { DataTypes } = require("sequelize");
const Workflow = sequelize.define("Workflow",{
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    name:{
        type: DataTypes.STRING,
        allowNull: false
    },
    description:{
        type: DataTypes.TEXT,

    },
    is_active:{
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    trigger_type:{
        type: DataTypes.ENUM["CRON", "WEBHOOK"],
        allowNull: false
    },
    cron_schedule:{
        type: DataTypes.STRING,
        allowNull: true
    },
    definition:{
        type: DataTypes.JSON,
        allowNull: false
    },
},{
    timestamps : true,
    createdAt: "created_at",
    updatedAt: "updated_at"
})

module.exports = Workflow