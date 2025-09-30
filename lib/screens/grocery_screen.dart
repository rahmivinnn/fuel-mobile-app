import 'package:flutter/material.dart';
import '../widgets/bottom_navigation.dart';

class GroceryScreen extends StatefulWidget {
  const GroceryScreen({super.key});

  @override
  State<GroceryScreen> createState() => _GroceryScreenState();
}

class _GroceryScreenState extends State<GroceryScreen> {
  final List<Map<String, dynamic>> _categories = [
    {
      'name': 'Snacks & Drinks',
      'icon': Icons.local_drink,
      'color': Colors.orange,
      'items': [
        {'name': 'Coca Cola', 'price': 2.50, 'image': '🥤'},
        {'name': 'Pepsi', 'price': 2.30, 'image': '🥤'},
        {'name': 'Chips', 'price': 3.99, 'image': '🍟'},
        {'name': 'Candy Bar', 'price': 1.99, 'image': '🍫'},
      ],
    },
    {
      'name': 'Car Care',
      'icon': Icons.car_repair,
      'color': Colors.blue,
      'items': [
        {'name': 'Motor Oil', 'price': 24.99, 'image': '🛢️'},
        {'name': 'Windshield Washer', 'price': 4.99, 'image': '🧴'},
        {'name': 'Air Freshener', 'price': 2.99, 'image': '🌸'},
        {'name': 'Tire Gauge', 'price': 12.99, 'image': '⚙️'},
      ],
    },
    {
      'name': 'Food & Essentials',
      'icon': Icons.shopping_basket,
      'color': Colors.green,
      'items': [
        {'name': 'Bread', 'price': 2.99, 'image': '🍞'},
        {'name': 'Milk', 'price': 3.49, 'image': '🥛'},
        {'name': 'Eggs', 'price': 4.99, 'image': '🥚'},
        {'name': 'Bananas', 'price': 1.99, 'image': '🍌'},
      ],
    },
  ];

  final Map<String, int> _cart = {};
  String _selectedCategory = 'Snacks & Drinks';

  @override
  Widget build(BuildContext context) {
    final selectedCategoryData = _categories.firstWhere(
      (category) => category['name'] == _selectedCategory,
    );

    return Scaffold(
      appBar: AppBar(
        title: const Text('Convenience Store'),
        centerTitle: true,
        actions: [
          Stack(
            children: [
              IconButton(
                onPressed: () => _showCart(context),
                icon: const Icon(Icons.shopping_cart),
              ),
              if (_cart.isNotEmpty)
                Positioned(
                  right: 8,
                  top: 8,
                  child: Container(
                    padding: const EdgeInsets.all(2),
                    decoration: BoxDecoration(
                      color: Colors.red,
                      borderRadius: BorderRadius.circular(10),
                    ),
                    constraints: const BoxConstraints(
                      minWidth: 16,
                      minHeight: 16,
                    ),
                    child: Text(
                      '${_cart.values.fold(0, (sum, qty) => sum + qty)}',
                      style: const TextStyle(
                        color: Colors.white,
                        fontSize: 12,
                      ),
                      textAlign: TextAlign.center,
                    ),
                  ),
                ),
            ],
          ),
        ],
      ),
      body: Column(
        children: [
          // Category Tabs
          Container(
            height: 60,
            padding: const EdgeInsets.symmetric(horizontal: 16),
            child: ListView.builder(
              scrollDirection: Axis.horizontal,
              itemCount: _categories.length,
              itemBuilder: (context, index) {
                final category = _categories[index];
                final isSelected = _selectedCategory == category['name'];
                return Padding(
                  padding: const EdgeInsets.only(right: 8),
                  child: FilterChip(
                    label: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Icon(
                          category['icon'],
                          size: 16,
                          color: isSelected ? Colors.white : category['color'],
                        ),
                        const SizedBox(width: 4),
                        Text(category['name']),
                      ],
                    ),
                    selected: isSelected,
                    selectedColor: category['color'],
                    onSelected: (selected) {
                      setState(() {
                        _selectedCategory = category['name'];
                      });
                    },
                  ),
                );
              },
            ),
          ),
          
          // Items Grid
          Expanded(
            child: GridView.builder(
              padding: const EdgeInsets.all(16),
              gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                crossAxisCount: 2,
                childAspectRatio: 0.8,
                crossAxisSpacing: 16,
                mainAxisSpacing: 16,
              ),
              itemCount: selectedCategoryData['items'].length,
              itemBuilder: (context, index) {
                final item = selectedCategoryData['items'][index];
                return _buildItemCard(item);
              },
            ),
          ),
        ],
      ),
      bottomNavigationBar: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          if (_cart.isNotEmpty)
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: Theme.of(context).primaryColor,
                borderRadius: const BorderRadius.vertical(
                  top: Radius.circular(20),
                ),
              ),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text(
                    'Total: \$${_calculateTotal().toStringAsFixed(2)}',
                    style: const TextStyle(
                      color: Colors.white,
                      fontSize: 18,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  ElevatedButton(
                    onPressed: () => _checkout(),
                    style: ElevatedButton.styleFrom(
                      backgroundColor: Colors.white,
                      foregroundColor: Theme.of(context).primaryColor,
                    ),
                    child: const Text('Checkout'),
                  ),
                ],
              ),
            ),
          const BottomNavigation(currentIndex: -1), // No specific index for grocery
        ],
      ),
    );
  }

  Widget _buildItemCard(Map<String, dynamic> item) {
    final itemKey = '${_selectedCategory}_${item['name']}';
    final quantity = _cart[itemKey] ?? 0;

    return Card(
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Item Image
            Expanded(
              flex: 3,
              child: Center(
                child: Text(
                  item['image'],
                  style: const TextStyle(fontSize: 48),
                ),
              ),
            ),
            
            // Item Name
            Text(
              item['name'],
              style: Theme.of(context).textTheme.titleSmall?.copyWith(
                fontWeight: FontWeight.w600,
              ),
              maxLines: 2,
              overflow: TextOverflow.ellipsis,
            ),
            const SizedBox(height: 4),
            
            // Price
            Text(
              '\$${item['price'].toStringAsFixed(2)}',
              style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                color: Theme.of(context).primaryColor,
                fontWeight: FontWeight.bold,
              ),
            ),
            const SizedBox(height: 8),
            
            // Add to Cart Button
            if (quantity == 0)
              SizedBox(
                width: double.infinity,
                child: ElevatedButton(
                  onPressed: () => _addToCart(itemKey, item),
                  style: ElevatedButton.styleFrom(
                    padding: const EdgeInsets.symmetric(vertical: 8),
                  ),
                  child: const Text('Add'),
                ),
              )
            else
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  IconButton(
                    onPressed: () => _removeFromCart(itemKey),
                    icon: const Icon(Icons.remove_circle),
                    color: Colors.red,
                  ),
                  Text(
                    quantity.toString(),
                    style: Theme.of(context).textTheme.titleMedium?.copyWith(
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  IconButton(
                    onPressed: () => _addToCart(itemKey, item),
                    icon: const Icon(Icons.add_circle),
                    color: Theme.of(context).primaryColor,
                  ),
                ],
              ),
          ],
        ),
      ),
    );
  }

  void _addToCart(String itemKey, Map<String, dynamic> item) {
    setState(() {
      _cart[itemKey] = (_cart[itemKey] ?? 0) + 1;
    });
  }

  void _removeFromCart(String itemKey) {
    setState(() {
      if (_cart[itemKey] != null) {
        if (_cart[itemKey]! > 1) {
          _cart[itemKey] = _cart[itemKey]! - 1;
        } else {
          _cart.remove(itemKey);
        }
      }
    });
  }

  double _calculateTotal() {
    double total = 0;
    for (final entry in _cart.entries) {
      final categoryName = entry.key.split('_')[0];
      final itemName = entry.key.split('_').skip(1).join('_');
      final category = _categories.firstWhere((cat) => cat['name'] == categoryName);
      final item = category['items'].firstWhere((item) => item['name'] == itemName);
      total += item['price'] * entry.value;
    }
    return total;
  }

  void _showCart(BuildContext context) {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(20)),
      ),
      builder: (context) {
        return DraggableScrollableSheet(
          initialChildSize: 0.7,
          maxChildSize: 0.9,
          minChildSize: 0.5,
          builder: (context, scrollController) {
            return Container(
              padding: const EdgeInsets.all(20),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Center(
                    child: Container(
                      width: 40,
                      height: 4,
                      decoration: BoxDecoration(
                        color: Colors.grey[300],
                        borderRadius: BorderRadius.circular(2),
                      ),
                    ),
                  ),
                  const SizedBox(height: 20),
                  
                  Text(
                    'Shopping Cart',
                    style: Theme.of(context).textTheme.headlineSmall,
                  ),
                  const SizedBox(height: 20),
                  
                  if (_cart.isEmpty)
                    const Expanded(
                      child: Center(
                        child: Text('Your cart is empty'),
                      ),
                    )
                  else
                    Expanded(
                      child: ListView.builder(
                        controller: scrollController,
                        itemCount: _cart.length,
                        itemBuilder: (context, index) {
                          final entry = _cart.entries.elementAt(index);
                          final categoryName = entry.key.split('_')[0];
                          final itemName = entry.key.split('_').skip(1).join('_');
                          final category = _categories.firstWhere(
                            (cat) => cat['name'] == categoryName,
                          );
                          final item = category['items'].firstWhere(
                            (item) => item['name'] == itemName,
                          );
                          
                          return ListTile(
                            leading: Text(
                              item['image'],
                              style: const TextStyle(fontSize: 24),
                            ),
                            title: Text(item['name']),
                            subtitle: Text('\$${item['price'].toStringAsFixed(2)} each'),
                            trailing: Row(
                              mainAxisSize: MainAxisSize.min,
                              children: [
                                Text('${entry.value}x'),
                                const SizedBox(width: 8),
                                Text(
                                  '\$${(item['price'] * entry.value).toStringAsFixed(2)}',
                                  style: const TextStyle(fontWeight: FontWeight.bold),
                                ),
                              ],
                            ),
                          );
                        },
                      ),
                    ),
                  
                  if (_cart.isNotEmpty) ...[
                    const Divider(),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text(
                          'Total:',
                          style: Theme.of(context).textTheme.titleLarge,
                        ),
                        Text(
                          '\$${_calculateTotal().toStringAsFixed(2)}',
                          style: Theme.of(context).textTheme.titleLarge?.copyWith(
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                      ],
                    ),
                  ],
                ],
              ),
            );
          },
        );
      },
    );
  }

  void _checkout() {
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Checkout'),
        content: Text(
          'Order total: \$${_calculateTotal().toStringAsFixed(2)}\n\nItems will be delivered with your fuel order.',
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(),
            child: const Text('Cancel'),
          ),
          TextButton(
            onPressed: () {
              Navigator.of(context).pop();
              setState(() {
                _cart.clear();
              });
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(
                  content: Text('Order placed successfully!'),
                ),
              );
            },
            child: const Text('Place Order'),
          ),
        ],
      ),
    );
  }
}