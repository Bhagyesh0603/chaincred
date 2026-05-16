// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract GigChain {
    struct Gig {
        uint256 id;
        address freelancer;
        string title;
        string description;
        uint256 price; // In Wei
        bool isActive;
    }

    struct Order {
        uint256 id;
        uint256 gigId;
        address client;
        uint256 amount;
        bool isCompleted;
        bool isRefunded;
    }

    uint256 public nextGigId;
    uint256 public nextOrderId;

    mapping(uint256 => Gig) public gigs;
    mapping(uint256 => Order) public orders;

    event GigPosted(uint256 indexed gigId, address indexed freelancer, string title, uint256 price);
    event OrderPlaced(uint256 indexed orderId, uint256 indexed gigId, address indexed client, uint256 amount);
    event OrderCompleted(uint256 indexed orderId, address indexed freelancer, uint256 amount);

    // Post a new Gig to the marketplace
    function postGig(string memory _title, string memory _description, uint256 _price) external {
        require(_price > 0, "Price must be greater than 0");

        gigs[nextGigId] = Gig({
            id: nextGigId,
            freelancer: msg.sender,
            title: _title,
            description: _description,
            price: _price,
            isActive: true
        });

        emit GigPosted(nextGigId, msg.sender, _title, _price);
        nextGigId++;
    }

    // Client locks the payment in escrow
    function lockPayment(uint256 _gigId) external payable {
        Gig storage gig = gigs[_gigId];
        require(gig.isActive, "Gig is not active");
        require(msg.value == gig.price, "Must send exact gig price");

        orders[nextOrderId] = Order({
            id: nextOrderId,
            gigId: _gigId,
            client: msg.sender,
            amount: msg.value,
            isCompleted: false,
            isRefunded: false
        });

        emit OrderPlaced(nextOrderId, _gigId, msg.sender, msg.value);
        nextOrderId++;
    }

    // Client confirms order is done, releases funds to Freelancer
    function releaseFunds(uint256 _orderId) external {
        Order storage order = orders[_orderId];
        require(msg.sender == order.client, "Only client can release funds");
        require(!order.isCompleted, "Order already completed");
        require(!order.isRefunded, "Order already refunded");

        Gig storage gig = gigs[order.gigId];

        order.isCompleted = true;
        payable(gig.freelancer).transfer(order.amount);

        emit OrderCompleted(_orderId, gig.freelancer, order.amount);
    }
}
