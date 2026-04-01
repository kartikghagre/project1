sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], (Controller, JSONModel, MessageToast) => {
    "use strict";

    return Controller.extend("project1.controller.View1", {
        onInit: function () {

            // create JSON model
            var oData = {
                Products: [
                    { ProductID: "P100", ProductName: "Laptop", Price: 75000 },
                    { ProductID: "P101", ProductName: "Mobile", Price: 25000 },
                    { ProductID: "P102", ProductName: "Tablet", Price: 30000 }
                ]
            };

            var oModel = new JSONModel(oData);

            // set model to view
            this.getView().setModel(oModel);

        },

        onItemPress: function (oEvent) {

            var oItem = oEvent.getSource();
            var oContext = oItem.getBindingContext();
            var oData = oContext.getObject();

            MessageToast.show("Selected Product: " + oData.ProductName);

        }

    });
});