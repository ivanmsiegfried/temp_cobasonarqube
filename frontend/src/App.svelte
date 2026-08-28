<script>
  let daftarBuku = [];
  let loading = true;
  let pesan = '';
  let pesanTipe = 'info'; // 'info' | 'success' | 'error'

  // Form state
  let formMode = 'tambah'; // 'tambah' | 'edit'
  let editId = null;
  let judul = '';
  let penulis = '';
  let tahun_terbit = '';

  async function ambilBuku() {
    loading = true;
    try {
      const res = await fetch('/api/buku');
      daftarBuku = await res.json();
    } catch (e) {
      setPesan('Gagal mengambil data: ' + e.message, 'error');
    } finally {
      loading = false;
    }
  }

  function setPesan(teks, tipe = 'info') {
    pesan = teks;
    pesanTipe = tipe;
    setTimeout(() => (pesan = ''), 3000);
  }

  async function simpanBuku(e) {
    e.preventDefault();
    const payload = {
      judul,
      penulis,
      tahun_terbit: parseInt(tahun_terbit, 10),
    };
    try {
      if (formMode === 'tambah') {
        await fetch('/api/buku', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        setPesan('Buku berhasil ditambahkan ✓', 'success');
      } else {
        await fetch('/api/buku/' + editId, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        setPesan('Buku berhasil diperbarui ✓', 'success');
      }
      resetForm();
      ambilBuku();
    } catch (e) {
      setPesan('Terjadi kesalahan: ' + e.message, 'error');
    }
  }

  function editBuku(b) {
    formMode = 'edit';
    editId = b.id;
    judul = b.judul;
    penulis = b.penulis;
    tahun_terbit = b.tahun_terbit;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function hapusBuku(id) {
    if (!confirm('Hapus buku ini?')) return;
    try {
      await fetch('/api/buku/' + id, { method: 'DELETE' });
      setPesan('Buku dihapus', 'info');
      ambilBuku();
    } catch (e) {
      setPesan('Gagal menghapus: ' + e.message, 'error');
    }
  }

  function resetForm() {
    formMode = 'tambah';
    editId = null;
    judul = '';
    penulis = '';
    tahun_terbit = '';
  }

  ambilBuku();
</script>

<div class="min-h-screen bg-snyk-bg">
  <!-- Top nav ala Snyk -->
  <nav class="border-b border-snyk-border bg-snyk-panel/80 backdrop-blur sticky top-0 z-10">
    <div class="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="h-7 w-7 rounded-md bg-snyk-accent flex items-center justify-center text-snyk-bg font-black text-sm">
          B
        </div>
        <div class="flex items-baseline gap-2">
          <span class="font-bold tracking-tight text-snyk-text">BukuKita</span>
          <span class="text-xs text-snyk-accent font-mono">CRUD API</span>
        </div>
      </div>
      <div class="flex items-center gap-4 text-sm text-snyk-muted">
        <span class="hidden sm:inline">Svelte · Express · Sequelize · SQLite</span>
        <span class="bg-snyk-border text-snyk-text rounded-full px-3 py-1 text-xs flex items-center gap-2">
          <span class="h-1.5 w-1.5 rounded-full bg-snyk-accent animate-pulse"></span>
          API Online
        </span>
      </div>
    </div>
  </nav>

  <main class="mx-auto max-w-6xl px-6 py-8">
    <!-- Hero -->
    <header class="mb-8">
      <h1 class="text-3xl font-extrabold tracking-tight text-snyk-text flex items-center gap-3">
        Koleksi Buku
        <span class="bg-snyk-border/70 text-snyk-accent font-mono text-xs px-2 py-1 rounded-md">{daftarBuku.length} item</span>
      </h1>
      <p class="text-snyk-muted mt-1">
        Manajemen data buku dengan Create, Read, Update, Delete (CRUD)
      </p>
    </header>

    {#if pesan}
      <div
        class="mb-6 px-4 py-3 rounded-lg border text-sm flex items-center gap-3
        {pesanTipe === 'success' && 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'}
        {pesanTipe === 'error' && 'bg-snyk-danger/10 border-snyk-danger/30 text-snyk-danger'}
        {pesanTipe === 'info' && 'bg-sky-500/10 border-sky-500/30 text-sky-300'}"
      >
        {pesan}
      </div>
    {/if}

    <div class="grid lg:grid-cols-5 gap-6">
      <!-- Form -->
      <section class="lg:col-span-2">
        <div class="bg-snyk-panel border border-snyk-border rounded-xl shadow-card overflow-hidden sticky top-20">
          <div class="px-5 py-4 border-b border-snyk-border flex items-center justify-between">
            <h2 class="font-semibold text-snyk-text">
              {formMode === 'tambah' ? 'Tambah Buku' : `Edit Buku #${editId}`}
            </h2>
            <span
              class="text-xs font-mono px-2 py-1 rounded
              {formMode === 'tambah' ? 'bg-snyk-accent/15 text-snyk-accent' : 'bg-snyk-warn/15 text-snyk-warn'}"
            >
              {formMode === 'tambah' ? 'POST /api/buku' : 'PUT /api/buku'}
            </span>
          </div>
          <form on:submit={simpanBuku} class="p-5 space-y-4">
            <label class="block">
              <span class="text-xs font-medium text-snyk-muted uppercase tracking-wider">Judul</span>
              <input
                type="text"
                bind:value={judul}
                required
                placeholder="Contoh: Laskar Pelangi"
                class="mt-1.5 w-full px-3 py-2.5 bg-snyk-bg border border-snyk-border rounded-lg text-sm text-snyk-text placeholder-snyk-muted/50 focus:border-snyk-accent focus:outline-none focus:ring-1 focus:ring-snyk-accent/40 transition"
              />
            </label>
            <label class="block">
              <span class="text-xs font-medium text-snyk-muted uppercase tracking-wider">Penulis</span>
              <input
                type="text"
                bind:value={penulis}
                required
                placeholder="Nama penulis"
                class="mt-1.5 w-full px-3 py-2.5 bg-snyk-bg border border-snyk-border rounded-lg text-sm text-snyk-text placeholder-snyk-muted/50 focus:border-snyk-accent focus:outline-none focus:ring-1 focus:ring-snyk-accent/40 transition"
              />
            </label>
            <label class="block">
              <span class="text-xs font-medium text-snyk-muted uppercase tracking-wider">Tahun Terbit</span>
              <input
                type="number"
                bind:value={tahun_terbit}
                required
                placeholder="2020"
                min="1000"
                max="2100"
                class="mt-1.5 w-full px-3 py-2.5 bg-snyk-bg border border-snyk-border rounded-lg text-sm text-snyk-text placeholder-snyk-muted/50 focus:border-snyk-accent focus:outline-none focus:ring-1 focus:ring-snyk-accent/40 transition"
              />
            </label>
            <div class="flex gap-3 pt-1">
              <button
                type="submit"
                class="flex-1 px-4 py-2.5 rounded-lg font-semibold text-sm transition
                {formMode === 'tambah'
                  ? 'bg-snyk-accent hover:bg-snyk-accentDark text-snyk-bg'
                  : 'bg-snyk-warn hover:brightness-110 text-snyk-bg'}"
              >
                {formMode === 'tambah' ? '＋ Tambah Buku' : '💾 Simpan Perubahan'}
              </button>
              {#if formMode === 'edit'}
                <button
                  type="button"
                  on:click={resetForm}
                  class="px-4 py-2.5 rounded-lg border border-snyk-border text-snyk-muted hover:text-snyk-text hover:border-snyk-bg transition text-sm"
                >
                  Batal
                </button>
              {/if}
            </div>
          </form>
        </div>
      </section>

      <!-- Daftar Buku -->
      <section class="lg:col-span-3">
        <div class="bg-snyk-panel border border-snyk-border rounded-xl shadow-card overflow-hidden">
          <div class="px-5 py-4 border-b border-snyk-border flex items-center justify-between">
            <h2 class="font-semibold text-snyk-text">Daftar Buku</h2>
            <span class="text-xs text-snyk-muted font-mono">GET /api/buku</span>
          </div>

          {#if loading}
            <div class="p-12 text-center space-y-3">
              <div class="mx-auto h-8 w-8 border-2 border-snyk-border border-t-snyk-accent rounded-full animate-spin"></div>
              <p class="text-sm text-snyk-muted">Mengambil data…</p>
            </div>
          {:else if daftarBuku.length === 0}
            <div class="p-12 text-center">
              <div class="text-4xl mb-3">📭</div>
              <p class="text-snyk-muted text-sm">Belum ada buku. Tambahkan lewat form di samping.</p>
            </div>
          {:else}
            <div class="overflow-x-auto">
              <table class="w-full text-sm">
                <thead>
                  <tr class="border-b border-snyk-border text-left text-xs uppercase tracking-wider text-snyk-muted">
                    <th class="px-5 py-3 font-medium">ID</th>
                    <th class="px-5 py-3 font-medium">Judul</th>
                    <th class="px-5 py-3 font-medium">Penulis</th>
                    <th class="px-5 py-3 font-medium">Tahun</th>
                    <th class="px-5 py-3 font-medium text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {#each daftarBuku as buku, i}
                    <tr class="border-b border-snyk-border/60 hover:bg-snyk-bg/40 transition">
                      <td class="px-5 py-3.5 font-mono text-snyk-accent">{buku.id}</td>
                      <td class="px-5 py-3.5 font-medium text-snyk-text">{buku.judul}</td>
                      <td class="px-5 py-3.5 text-snyk-muted">{buku.penulis}</td>
                      <td class="px-5 py-3.5">
                        <span class="bg-snyk-teal/10 text-snyk-teal px-2 py-0.5 rounded font-mono text-xs">
                          {buku.tahun_terbit}
                        </span>
                      </td>
                      <td class="px-5 py-3.5">
                        <div class="flex justify-end gap-2">
                          <button
                            on:click={() => editBuku(buku)}
                            class="px-3 py-1.5 rounded-lg text-xs font-medium border border-snyk-border text-snyk-text hover:border-snyk-accent hover:text-snyk-accent transition"
                          >
                            ✏️ Edit
                          </button>
                          <button
                            on:click={() => hapusBuku(buku.id)}
                            class="px-3 py-1.5 rounded-lg text-xs font-medium bg-snyk-danger/10 text-snyk-danger hover:bg-snyk-danger hover:text-white transition"
                          >
                            🗑 Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  {/each}
                </tbody>
              </table>
            </div>
          {/if}
        </div>
      </section>
    </div>

    <!-- Footer -->
    <footer class="mt-10 border-t border-snyk-border pt-5 text-xs text-snyk-muted flex flex-wrap items-center justify-between gap-2">
      <span>BukuKita · CRUD demo app</span>
      <span class="font-mono">Svelte + Vite → API Express (localhost:4001) → SQLite</span>
    </footer>
  </main>
</div>
