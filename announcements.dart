import 'package:flutter/material.dart';
import 'package:supabase_flutter/supabase_flutter.dart';

class AnnouncementsPage extends StatefulWidget {
  final bool isAdmin;
  const AnnouncementsPage({super.key, this.isAdmin = false});

  @override
  State<AnnouncementsPage> createState() => _AnnouncementsPageState();
}

class _AnnouncementsPageState extends State<AnnouncementsPage> {
  final _table = Supabase.instance.client.from('announcements');
  late Future<List<Map<String, dynamic>>> _items = _load();

  Future<List<Map<String, dynamic>>> _load() async =>
      await _table.select().order('created_at', ascending: false);

  void _refresh() {
    setState(() {
      _items = _load();
    });
  }

  void _message(String text) {
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(text)));
  }

  Future<void> _add() async {
    final title = TextEditingController();
    final body = TextEditingController();
    final ok = await showDialog<bool>(
      context: context,
      builder: (c) => AlertDialog(
        title: const Text('إعلان جديد'),
        content: SingleChildScrollView(
          child: Column(mainAxisSize: MainAxisSize.min, children: [
            TextField(
              controller: title,
              decoration: const InputDecoration(labelText: 'العنوان'),
            ),
            TextField(
              controller: body,
              maxLines: 4,
              decoration: const InputDecoration(labelText: 'نص الإعلان'),
            ),
          ]),
        ),
        actions: [
          TextButton(
              onPressed: () => Navigator.pop(c, false),
              child: const Text('إلغاء')),
          ElevatedButton(
              onPressed: () => Navigator.pop(c, true),
              child: const Text('نشر')),
        ],
      ),
    );
    if (ok != true) return;
    if (title.text.trim().isEmpty || body.text.trim().isEmpty) {
      _message('اكتب العنوان والنص');
      return;
    }
    try {
      await _table.insert(
          {'title': title.text.trim(), 'body': body.text.trim()});
      _message('تم نشر الإعلان');
      _refresh();
    } catch (e) {
      _message('تعذر النشر: $e');
    }
  }

  Future<void> _delete(int id) async {
    final ok = await showDialog<bool>(
      context: context,
      builder: (c) => AlertDialog(
        title: const Text('حذف الإعلان؟'),
        actions: [
          TextButton(
              onPressed: () => Navigator.pop(c, false),
              child: const Text('إلغاء')),
          TextButton(
              onPressed: () => Navigator.pop(c, true),
              child: const Text('حذف')),
        ],
      ),
    );
    if (ok != true) return;
    try {
      await _table.delete().eq('id', id);
      _refresh();
    } catch (e) {
      _message('تعذر الحذف: $e');
    }
  }

  @override
  Widget build(BuildContext context) {
    return Directionality(
      textDirection: TextDirection.rtl,
      child: Scaffold(
        appBar: AppBar(title: const Text('الإعلانات'), actions: [
          IconButton(onPressed: _refresh, icon: const Icon(Icons.refresh)),
        ]),
        floatingActionButton: widget.isAdmin
            ? FloatingActionButton.extended(
                onPressed: _add,
                icon: const Icon(Icons.add),
                label: const Text('إعلان جديد'),
              )
            : null,
        body: FutureBuilder<List<Map<String, dynamic>>>(
          future: _items,
          builder: (context, snap) {
            if (snap.connectionState != ConnectionState.done) {
              return const Center(child: CircularProgressIndicator());
            }
            if (snap.hasError) {
              return Center(child: Text('تعذر التحميل: ${snap.error}'));
            }
            final list = snap.data ?? [];
            if (list.isEmpty) {
              return const Center(child: Text('لا توجد إعلانات بعد'));
            }
            return ListView.builder(
              padding: const EdgeInsets.fromLTRB(12, 12, 12, 90),
              itemCount: list.length,
              itemBuilder: (context, i) {
                final a = list[i];
                final date = DateTime.parse(a['created_at'] as String)
                    .toLocal()
                    .toString()
                    .substring(0, 16);
                return Card(
                  child: ListTile(
                    title: Text(a['title'] as String,
                        style: const TextStyle(fontWeight: FontWeight.bold)),
                    subtitle: Text('${a['body']}\n$date'),
                    trailing: widget.isAdmin
                        ? IconButton(
                            icon: const Icon(Icons.delete_outline),
                            onPressed: () => _delete(a['id'] as int),
                          )
                        : null,
                  ),
                );
              },
            );
          },
        ),
      ),
    );
  }
}
